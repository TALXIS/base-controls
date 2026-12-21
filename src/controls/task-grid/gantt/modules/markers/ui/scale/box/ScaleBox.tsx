import type { IScaleRenderProps } from "../components";

/** A box as tall as the scale, lifting the chip to its row. */
export const ScaleBox = (props: IScaleRenderProps) => <div className={props.className} style={{ height: props.scaleHeight, paddingBottom: props.row * props.rowHeight }}>{props.children}</div>;
