import { useMemo } from "react";
import { ICellProgressComponents, CellProgressComponents } from "./components";
import { getCellProgressStyles } from "./styles";
import { ProgressBar } from "./bar";

export interface ICellProgressProps {
    /** From 0 to 100. */
    value: number;
    components?: Partial<ICellProgressComponents>;
}

const CellProgressRoot = (props: ICellProgressProps) => {
    const components = { ...CellProgressComponents, ...props.components };
    const styles = useMemo(() => getCellProgressStyles(), []);
    return components.onRender({ className: styles.progress, percent: props.value });
};

/** A bar filled to the value, with the value after it. */
export const CellProgress = Object.assign(CellProgressRoot, {
    Bar: ProgressBar,
});
