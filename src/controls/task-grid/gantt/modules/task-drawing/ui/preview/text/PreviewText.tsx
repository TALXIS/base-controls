import type { IPreviewTextRenderProps } from "../components";

/** The callout's text. */
export const PreviewText = (props: IPreviewTextRenderProps) => <div className={props.className}>{props.text}</div>;
