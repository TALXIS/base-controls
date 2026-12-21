import type { ICountRenderProps } from "../components";

/** The count in brackets. */
export const CountText = (props: ICountRenderProps) => <span className={props.className}>({props.count})</span>;
