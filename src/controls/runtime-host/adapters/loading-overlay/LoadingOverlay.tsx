import { IRuntime, IRuntimeLoadingEvents, useEventEmitter, useRerender } from "@core";
import { ILoadingOverlayComponents, LoadingOverlay as SharedLoadingOverlay } from "@ui/loading";
import { useRuntime } from "../root";

export interface ILoadingOverlayProps {
    components?: Partial<ILoadingOverlayComponents>;
}

/** Covers the runtime's box while its loading is shown. */
export const LoadingOverlay = (props: ILoadingOverlayProps) => {
    const { loading } = useRuntime<IRuntime>();
    const { rerender } = useRerender();
    useEventEmitter<IRuntimeLoadingEvents>(loading.events, 'onLoadingChanged', rerender);
    return <SharedLoadingOverlay.Root isLoading={loading.isLoading()} message={loading.getMessage()} components={props.components} />;
};
