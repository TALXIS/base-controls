import { ReactNode, useMemo } from "react";
import { MarkerUiScaleComponents, IMarkerUiScaleComponents } from "./components";
import { getMarkerUiScaleStyles } from "./styles";

/** Which side of its line a chip runs to. */
export type MarkerChipDirection = 'right' | 'left';

export interface IMarkerUiScaleProps {
    scaleHeight: number;
    /** The row the chip sits in, counted up from the scale's bottom. */
    row?: number;
    /** The height of one row of chips. */
    rowHeight?: number;
    direction?: MarkerChipDirection;
    /** The chip. */
    children?: ReactNode;
    components?: Partial<IMarkerUiScaleComponents>;
}

/** The part of a column on the scale, where the chip sits. */
export const MarkerUiScale = (props: IMarkerUiScaleProps) => {
    const components = { ...MarkerUiScaleComponents, ...props.components };
    const direction = props.direction ?? 'right';
    const styles = useMemo(() => getMarkerUiScaleStyles(direction), [direction]);

    return components.onRender({ className: styles.scale, scaleHeight: props.scaleHeight, row: props.row ?? 0, rowHeight: props.rowHeight ?? 0, direction, children: props.children });
};
