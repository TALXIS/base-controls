import { useMemo } from "react";
import { IRowLoadingComponents, RowLoadingComponents } from "./components";
import { getRowLoadingStyles } from "./styles";
import { LoadingShimmer } from "./shimmer";

export interface IRowLoadingProps {
    components?: Partial<IRowLoadingComponents>;
}

const RowLoadingRoot = (props: IRowLoadingProps) => {
    const components = { ...RowLoadingComponents, ...props.components };
    const styles = useMemo(() => getRowLoadingStyles(), []);

    return components.onRender({ className: styles.root, isLoading: true });
};

/** A placeholder the width of the row. */
export const RowLoading = Object.assign(RowLoadingRoot, {
    Shimmer: LoadingShimmer,
});
