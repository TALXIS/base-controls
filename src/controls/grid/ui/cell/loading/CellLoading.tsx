import { useMemo } from "react";
import { css } from "@fluentui/react";
import { CellLoadingComponents, ICellLoadingComponents } from "./components";
import { getCellLoadingStyles } from "./styles";
import { LoadingShimmer } from "./shimmer";

export interface ICellLoadingProps {
    /** Whether the cell is waiting on something. */
    isLoading?: boolean;
    /** Put on the shimmer's root, alongside its own class. */
    className?: string;
    children?: React.ReactNode;
    components?: Partial<ICellLoadingComponents>;
}

const CellLoadingRoot = (props: ICellLoadingProps) => {
    const components = { ...CellLoadingComponents, ...props.components };
    const styles = useMemo(() => getCellLoadingStyles(), []);

    if (!props.isLoading) {
        return <>{props.children}</>;
    }
    return components.onRender({ className: css(styles.shimmerRoot, props.className), isLoading: true });
};

/** What a cell shows while its value is fetched: wrap it around what it stands in for. */
export const CellLoading = Object.assign(CellLoadingRoot, {
    Shimmer: LoadingShimmer,
});
