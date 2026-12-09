import { ProgressBar } from "./bar";

/** What the percent complete bar is handed. */
export interface ICellProgressRenderProps {
    className: string;
    /** From 0 to 100. */
    percent: number;
}

/** The replaceable pieces of the percent complete bar. */
export interface ICellProgressComponents {
    /** Defaults to `TaskGrid.Ui.PercentCompleteCell.Progress.Bar`. */
    onRender: (props: ICellProgressRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICellProgressComponents}. */
export const CellProgressComponents: ICellProgressComponents = {
    onRender: props => <ProgressBar {...props} />,
};
