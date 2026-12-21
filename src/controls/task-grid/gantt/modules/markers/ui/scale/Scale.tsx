import { ReactNode, useMemo } from "react";
import { ScaleComponents, IScaleComponents } from "./components";
import { getScaleStyles } from "./styles";
import { ScaleBox } from "./box";

/** Which side of its line a chip runs to. */
export type MarkerChipDirection = 'right' | 'left';

export interface IScaleProps {
    scaleHeight: number;
    /** The row the chip sits in, counted up from the scale's bottom. */
    row?: number;
    /** The height of one row of chips. */
    rowHeight?: number;
    direction?: MarkerChipDirection;
    /** The chip. */
    children?: ReactNode;
    components?: Partial<IScaleComponents>;
}

const ScaleRoot = (props: IScaleProps) => {
    const components = { ...ScaleComponents, ...props.components };
    const direction = props.direction ?? 'right';
    const styles = useMemo(() => getScaleStyles(direction), [direction]);

    return components.onRender({ className: styles.scale, scaleHeight: props.scaleHeight, row: props.row ?? 0, rowHeight: props.rowHeight ?? 0, direction, children: props.children });
};

/** The part of a column on the scale, where the chip sits. */
export const Scale = Object.assign(ScaleRoot, {
    /** A box as tall as the scale, lifting the chip to its row. */
    Box: ScaleBox,
});
