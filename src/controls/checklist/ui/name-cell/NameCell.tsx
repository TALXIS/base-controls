import { useMemo } from "react";
import { css } from "@fluentui/react";
import { IChecklistUiNameCellComponents, ChecklistUiNameCellComponents } from "./components";
import { getChecklistUiNameCellStyles } from "./styles";

export interface IChecklistUiNameCellProps {
    className?: string;
    children?: React.ReactNode;
    /** Strikes the name through. */
    isCompleted: boolean;
    components?: Partial<IChecklistUiNameCellComponents>;
}

/** The box an item's name is drawn in, struck through once the item is finished; it replaces the value's own. */
export const ChecklistUiNameCell = (props: IChecklistUiNameCellProps) => {
    const { isCompleted } = props;
    const components = { ...ChecklistUiNameCellComponents, ...props.components };
    const styles = useMemo(() => getChecklistUiNameCellStyles(), []);
    return components.onRender({ className: css(props.className, isCompleted && styles.completed), isCompleted, children: props.children });
};
