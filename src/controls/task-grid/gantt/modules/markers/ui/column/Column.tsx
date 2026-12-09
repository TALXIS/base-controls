import { ReactNode, useMemo } from "react";
import { ColumnComponents, IColumnComponents } from "./components";
import { getColumnStyles } from "./styles";
import { ColumnBox } from "./box";

export interface IColumnProps {
    /** Where the marker's date is on the timeline, in pixels. */
    left: number;
    /** The track and the scale. */
    children?: ReactNode;
    components?: Partial<IColumnComponents>;
}

const ColumnRoot = (props: IColumnProps) => {
    const components = { ...ColumnComponents, ...props.components };
    const styles = useMemo(() => getColumnStyles(), []);

    return components.onRender({ className: styles.column, left: props.left, children: props.children });
};

/** A zero-width column at a date, down the whole timeline. */
export const Column = Object.assign(ColumnRoot, {
    /** A box placed at the marker's offset. */
    Box: ColumnBox,
});
