import { useMemo } from "react";
import { useLabels } from "@labels";
import { ILoadingBoundaryComponents, LoadingBoundaryComponents } from "./components";
import { LOADING_BOUNDARY_LABELS } from "./labels";
import { getLoadingBoundaryStyles } from "./styles";

export interface ILoadingBoundaryProps {
    /** Draws the spinner in place of the children while `true`. */
    isLoading: boolean;
    children?: React.ReactNode;
    components?: Partial<ILoadingBoundaryComponents>;
}

/** A spinner with a text beside it while `isLoading`, otherwise the children. */
export const LoadingBoundaryRoot = (props: ILoadingBoundaryProps) => {
    const components = { ...LoadingBoundaryComponents, ...props.components };
    const styles = useMemo(() => getLoadingBoundaryStyles(), []);
    const labels = useLabels(LOADING_BOUNDARY_LABELS);

    if (!props.isLoading) {
        return <>{props.children}</>;
    }
    return components.onRender({
        className: styles.loadingBoundary,
        children: <>
            {components.onRenderSpinner()}
            {components.onRenderText({ text: labels.get('loadingBoundary.loading') })}
        </>,
    });
};
