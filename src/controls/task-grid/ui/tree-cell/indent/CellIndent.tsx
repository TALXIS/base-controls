import { useMemo } from "react";
import { ICellIndentComponents, CellIndentComponents } from "./components";
import { getCellIndentStyles } from "./styles";

export interface ICellIndentProps {
    /** How deep in the tree the task is. */
    level: number;
    /** Whether the chevron follows the indent. */
    hasToggle: boolean;
    components?: Partial<ICellIndentComponents>;
}

/** The room before a task's subject that shows how deep in the tree it is. */
export const CellIndent = (props: ICellIndentProps) => {
    const components = { ...CellIndentComponents, ...props.components };
    const styles = useMemo(() => getCellIndentStyles(props.level, props.hasToggle), [props.level, props.hasToggle]);
    return components.onRender({ className: styles.indent, level: props.level, hasToggle: props.hasToggle });
};
