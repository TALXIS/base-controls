import type { IPreviewSpanRenderProps } from "../components";

/** A box placed over the span drawn so far. */
export const PreviewSpan = (props: IPreviewSpanRenderProps) => <div className={props.className} style={{ left: props.left, width: props.width, height: props.height }} />;
