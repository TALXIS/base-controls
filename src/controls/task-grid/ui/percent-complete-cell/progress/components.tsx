import { ProgressIndicator } from "@fluentui/react";

/** What the percent complete bar is handed. */
export interface ITaskGridUiPercentCompleteRenderProps {
    className: string;
    /** From 0 to 100. */
    percent: number;
}

/** The replaceable pieces of the percent complete bar. */
export interface ITaskGridUiPercentCompleteComponents {
    onRender: (props: ITaskGridUiPercentCompleteRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ITaskGridUiPercentCompleteComponents}. */
export const TaskGridUiPercentCompleteComponents: ITaskGridUiPercentCompleteComponents = {
    onRender: props => <ProgressIndicator className={props.className} barHeight={5} percentComplete={props.percent / 100} description={`${props.percent}%`} />,
};
