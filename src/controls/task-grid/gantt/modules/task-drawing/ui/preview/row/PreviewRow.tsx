import type { IPreviewRowRenderProps } from "../components";

/** A box placed over the row. */
export const PreviewRow = (props: IPreviewRowRenderProps) => <div className={props.className} style={{ top: props.top, height: props.height }}>{props.children}</div>;
