import { useMemo } from "react";
import { css } from "@fluentui/react";
import { INameCellComponents, NameCellComponents } from "./components";
import { getNameCellStyles } from "./styles";
import { CellBox } from "./box";

export interface INameCellProps {
    className?: string;
    children?: React.ReactNode;
    /** Strikes the name through. */
    isCompleted: boolean;
    components?: Partial<INameCellComponents>;
}

const NameCellRoot = (props: INameCellProps) => {
    const { isCompleted } = props;
    const components = { ...NameCellComponents, ...props.components };
    const styles = useMemo(() => getNameCellStyles(), []);
    return components.onRender({ className: css(props.className, isCompleted && styles.completed), isCompleted, children: props.children });
};

/** The box an item's name is drawn in, struck through once the item is finished; it replaces the value's own. */
export const NameCell = Object.assign(NameCellRoot, {
    Box: CellBox,
});
