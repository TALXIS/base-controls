import { useMemo } from "react";
import { css } from "@fluentui/react";
import { CellUiLoadingComponents, ICellUiLoadingComponents } from "./components";
import { getCellUiLoadingStyles } from "./styles";

export interface ICellUiLoadingProps {
    /** Whether the cell is waiting on something. */
    isLoading?: boolean;
    /** Put on the shimmer's root, alongside its own class. */
    className?: string;
    children?: React.ReactNode;
    components?: Partial<ICellUiLoadingComponents>;
}

/** What a cell shows while its value is fetched: wrap it around what it stands in for. */
export const CellUiLoading = (props: ICellUiLoadingProps) => {
    const components = { ...CellUiLoadingComponents, ...props.components };
    const styles = useMemo(() => getCellUiLoadingStyles(), []);

    if (!props.isLoading) {
        return <>{props.children}</>;
    }
    return components.onRender({ className: css(styles.shimmerRoot, props.className), isLoading: true });
};
