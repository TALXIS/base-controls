import { ErrorState } from "@ui/error-state";
import type { ILoadingBoundaryComponents } from "@ui/loading-boundary";
import type { ILoadingOverlayComponents } from "@ui/loading";
import type { IRuntimeExecuteErrorComponents } from "./adapters/execute-error";
import type { IRuntimeHostUiContainerComponents } from "./ui";

/** Replacements for what the host draws itself. */
export interface IRuntimeHostComponents {
    /** The box the host draws everything in. */
    container: Partial<IRuntimeHostUiContainerComponents>;
    /** What stands in for the runtime until it is ready. */
    placeholder: Partial<ILoadingBoundaryComponents>;
    /** What stands in for the runtime when its init failed or its UI threw. */
    mountError: Partial<IRuntimeMountErrorComponents>;
    /** What covers the ready runtime while its loading is shown. */
    loadingOverlay: Partial<ILoadingOverlayComponents>;
    /** How a failure of `execute` is shown. */
    executeError: Partial<IRuntimeExecuteErrorComponents>;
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
    /** Draws the failure; an `ErrorState` by default. */
    onRender: (props: IRuntimeMountErrorRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IRuntimeMountErrorComponents}. */
export const RuntimeMountErrorComponents: IRuntimeMountErrorComponents = {
    onRender: props => <ErrorState title={props.title} details={props.details} onRetry={props.onRetry} onOpenDetails={props.onOpenDetails && (() => props.onOpenDetails!())} />,
};
