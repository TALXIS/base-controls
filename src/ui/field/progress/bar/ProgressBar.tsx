import type { IProgressBarRenderProps } from "../components";

/** A box filled to the percent through its CSS variables. */
export const ProgressBar = (props: IProgressBarRenderProps) => <div className={props.className} style={{ '--progress-percent': `${props.percent}%`, '--progress-color': props.color } as React.CSSProperties} />;
