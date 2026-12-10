import { useContext, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { ErrorBoundary, IRuntime, IRuntimeEvents, IStateStore, RuntimeLifecycle, StateContext, useEventEmitter, useLatest, useRerender, useStateStore } from "@core";
import { useOpenErrorDialog } from "@pcf";
import { ILoadingBoundaryComponents, LoadingBoundary } from "@ui/loading-boundary";
import type { ILoadingOverlayComponents } from "@ui/loading";
import { RuntimeContext, RuntimeStatusContext } from "./adapters/root";
import { IContainerComponents } from "./ui/container";
import { LoadingOverlay } from "./adapters/loading-overlay";
import { IExecuteErrorComponents, ExecuteError } from "./adapters/execute-error";
import { RuntimeHostUi } from "./ui";

/** What the host runs: a runtime that owns a lifecycle. */
export interface IHostedRuntime extends IRuntime {
    /** This mount's lifecycle, which the host drives. */
    readonly lifecycle: RuntimeLifecycle;
    /** Where the controls inside this runtime keep their state. */
    getStateStore?(): IStateStore;
}

/** Replacements for what the host draws itself. */
export interface IRuntimeHostComponents {
    /** The box the host draws everything in. */
    container: Partial<IContainerComponents>;
    /** What stands in for the runtime until it is ready. */
    placeholder: Partial<ILoadingBoundaryComponents>;
    /** What stands in for the runtime when its init failed or its UI threw. */
    mountError: Partial<IRuntimeMountErrorComponents>;
    /** What covers the ready runtime while its loading is shown. */
    loadingOverlay: Partial<ILoadingOverlayComponents>;
    /** How a failure of `execute` is shown. */
    executeError: Partial<IExecuteErrorComponents>;
}

/** What the failure drawn in place of the runtime is handed. */
export interface IRuntimeMountErrorRenderProps {
    /** What went wrong. */
    title: string;
    details?: string;
    /** Set when there are details to open. */
    onOpenDetails?: () => void;
    /** Set when the runtime can be mounted again. */
    onRetry?: () => void;
}

/** The replaceable failure drawn in place of the runtime. */
export interface IRuntimeMountErrorComponents {
    /** Draws the failure; defaults to `RuntimeHost.Ui.MountError`, an `ErrorState`. */
    onRender: (props: IRuntimeMountErrorRenderProps) => JSX.Element | null;
}

const MOUNT_ERROR_COMPONENTS: IRuntimeMountErrorComponents = {
    onRender: props => <RuntimeHostUi.MountError {...props} />,
};

export interface IRuntimeHostProps<TRuntime extends IHostedRuntime> {
    /** Creates the runtime of one mount; called again on every remount. */
    createRuntime: () => TRuntime;
    /** Called with each new runtime, before its init; subscribe to its events here. */
    onSetup?: (runtime: TRuntime) => void;
    /** Called once per mount when everything the control draws is ready. */
    onReady?: (runtime: TRuntime) => void;
    /** Rendered once the runtime is ready; reads it with `useRuntime()`. */
    children?: React.ReactNode;
    /** Put on the box the host draws everything in. */
    className?: string;
    /** Replacements for what the host draws itself. */
    components?: Partial<IRuntimeHostComponents>;
}

/** One runtime per mount: creates it, drives its lifecycle, shows a failed init with a retry, and makes a new one on remount. */
export const RuntimeHostRoot = <TRuntime extends IHostedRuntime>(props: IRuntimeHostProps<TRuntime>) => {
    const [mountKey, setMountKey] = useState(0);
    return <RuntimeMount key={mountKey} {...props} onRemount={() => setMountKey(key => key + 1)} />;
};

//the lifecycle has already set `failed`, which the host draws
const IGNORE_FAILURE = () => undefined;

const RuntimeMount = <TRuntime extends IHostedRuntime>(props: IRuntimeHostProps<TRuntime> & { onRemount: () => void }) => {
    const propsRef = useLatest(props);
    const parentRuntime = useContext(RuntimeContext);
    const runtime = useMemo(() => props.createRuntime(), []);
    const { lifecycle } = runtime;
    const { rerender } = useRerender();
    const openErrorDialog = useOpenErrorDialog();
    const mountError = { ...MOUNT_ERROR_COMPONENTS, ...props.components?.mountError };

    //subscribed in the commit, before the init below starts
    useEventEmitter<IRuntimeEvents>(lifecycle.events, 'onStatusChanged', rerender);
    useEventEmitter<IRuntimeEvents>(lifecycle.events, 'onRemountRequested', () => propsRef.current.onRemount());
    useEventEmitter<IRuntimeEvents>(lifecycle.events, 'onStatusChanged', status => {
        if (status === 'ready') {
            propsRef.current.onReady?.(runtime);
        }
    });

    //before the paint, so a runtime that loads without waiting is drawn at once
    useLayoutEffect(() => {
        propsRef.current.onSetup?.(runtime);
        //a nested control that fails shows its own error, and its parent still gets ready
        lifecycle.init({ parent: parentRuntime?.lifecycle }).catch(IGNORE_FAILURE);
        return () => lifecycle.destroy();
    }, []);

    const status = lifecycle.getStatus();

    //runs after the children's effects, so every part drawn has added what to wait for
    useEffect(() => {
        if (status === 'rendering') {
            lifecycle.awaitReady().catch(IGNORE_FAILURE);
        }
    }, [status]);

    return <RuntimeContext.Provider value={runtime}>
        <RuntimeStatusContext.Provider value={status}>
            <RuntimeHostUi.Container className={props.className} components={props.components?.container}>
                <ErrorBoundary
                    error={status === 'failed' ? lifecycle.getError() : undefined}
                    onRetry={() => lifecycle.remount()}
                    fallback={error => mountError.onRender({ ...error, onOpenDetails: error.details === undefined ? undefined : () => openErrorDialog({ title: error.title, details: error.details! }) })}>
                    <LoadingBoundary.Root isLoading={status === 'initializing'} components={props.components?.placeholder}>
                        <RuntimeStateProvider runtime={runtime}>{props.children}</RuntimeStateProvider>
                    </LoadingBoundary.Root>
                </ErrorBoundary>
                <LoadingOverlay components={props.components?.loadingOverlay} />
                <ExecuteError components={props.components?.executeError} />
            </RuntimeHostUi.Container>
        </RuntimeStatusContext.Provider>
    </RuntimeContext.Provider>;
};

//so the the state is not requested from the runtime while it is still initializing
const RuntimeStateProvider = (props: { runtime: IHostedRuntime; children?: React.ReactNode }) => {
    const parentStateStore = useStateStore();
    const stateStore = useMemo(() => props.runtime.getStateStore?.() ?? parentStateStore, [parentStateStore]);
    return <StateContext.Provider value={stateStore}>{props.children}</StateContext.Provider>;
};
