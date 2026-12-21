import type { ITotalValueTextRenderProps } from "../components";

/** The total as a span. */
export const ValueText = (props: ITotalValueTextRenderProps) => <span className={props.className}>{props.text}</span>;
