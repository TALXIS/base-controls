import type { IBarMessageRenderProps } from "../components";

/** The message's HTML in a box. */
export const BarMessage = (props: IBarMessageRenderProps) => <div dangerouslySetInnerHTML={{ __html: props.html }} />;
