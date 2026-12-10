import { useMemo } from "react";
import type { ILoadingBoundaryComponents } from "@ui/loading-boundary";
import type { IRuntimeHostComponents } from "@controls/runtime-host";
import { getClassNames, useControlStateStore, useLatest } from "@core";
import { useLabelsService } from "@labels";
import { useTheme } from "@theme";
import { RuntimeHost } from "@controls/runtime-host";
import { DatasetControlRuntime, IDatasetControl, IDatasetControlModule, IDatasetControlStore } from "./runtime";
import { DatasetControlState } from "./runtime/DatasetControlState";
import { DatasetControlMount } from "./adapters/root/DatasetControlMount";
import { IContainerComponents } from "./ui/container";
import { ISkeletonComponents } from "./ui/skeleton";
import { DatasetControlUi } from "./ui";

/** Replacements for what the host and the root draw. */
export interface IDatasetControlComponents extends Partial<Omit<IRuntimeHostComponents, 'container' | 'placeholder'>> {
    /** The control's box, which the runtime is drawn in. */
    container?: Partial<IContainerComponents>;
    /** What stands in for the parts while the provider loads. */
    skeleton?: Partial<ISkeletonComponents>;
}

/** Props for `DatasetControl`. */
export interface IDatasetControlProps<TData = unknown> {
    /** The control's modules; read on every mount. */
    modules?: IDatasetControlModule[];
    /** Returns the store the provider and views come from, behind the skeleton; called on every mount. */
    onLoad: (control: IDatasetControl<TData>) => IDatasetControlStore<TData> | Promise<IDatasetControlStore<TData>>;
    /** Whether the control destroys the provider when it lets it go, on unmount and reload; defaults to `true`. */
    destroyProviderOnUnmount?: boolean;
    /** The parts, laid out in its header, body and footer. */
    children: React.ReactNode;
    /** `'100%'` fills the parent; the content's height when left out. */
    height?: string;
    /** Added to the control's box. */
    className?: string;
    /** The key the control's state is kept under in the state store. */
    stateKey?: string;
    /** Replacements for the box, the skeleton and the error. */
    components?: IDatasetControlComponents;
    /** Called with the control of each mount, before its init; subscribe to its events here. */
    onSetup?: (control: IDatasetControl<TData>) => void;
    /** Called once per mount when the control has loaded and is drawn. */
    onReady?: (control: IDatasetControl<TData>) => void;
}

/** Loads the provider and holds every part of the control; every load mounts it anew. */
export const DatasetControlRoot = <TData,>(props: IDatasetControlProps<TData>) => {
    const store = useControlStateStore(props.stateKey);
    //outlives every runtime: the next mount opens the view and state this one leaves
    const state = useMemo(() => new DatasetControlState({ store }), []);
    const propsRef = useLatest(props as IDatasetControlProps);
    const labelsServiceRef = useLatest(useLabelsService());
    const theme = useTheme();

    const createRuntime = () => new DatasetControlRuntime({
        getProps: () => propsRef.current,
        state,
        getLabelsService: () => labelsServiceRef.current,
        theme,
    });

    const { container, mountError, skeleton, loadingOverlay, executeError } = props.components ?? {};
    const runtimeContainer: IRuntimeHostComponents['container'] = {
        onRender: containerProps => <DatasetControlUi.Container height={props.height} className={getClassNames([containerProps.className, props.className])} components={container}>
            {containerProps.children}
        </DatasetControlUi.Container>,
    };
    const placeholder: Partial<ILoadingBoundaryComponents> = {
        onRender: () => <DatasetControlUi.Skeleton height={props.height} components={skeleton} />,
    };

    return RuntimeHost.Root

    return <RuntimeHost.Root<DatasetControlRuntime> createRuntime={createRuntime} onSetup={runtime => propsRef.current.onSetup?.(runtime)} onReady={runtime => propsRef.current.onReady?.(runtime)} components={{ container: runtimeContainer, mountError, placeholder, loadingOverlay, executeError }}>
        {/* the mount never reads view data */}
        <DatasetControlMount {...props as IDatasetControlProps} />
    </RuntimeHost.Root>;
};
