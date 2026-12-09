import type { ITotalValueTextRenderProps } from "../components";

/** The label as a span. */
export const ValueLabel = (props: ITotalValueTextRenderProps) => <span className={props.className}>{props.text}</span>;
