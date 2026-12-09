import type { IColumnRenderProps } from "../components";

/** A box placed at the marker's offset. */
export const ColumnBox = (props: IColumnRenderProps) => <div className={props.className} style={{ left: props.left }}>{props.children}</div>;
