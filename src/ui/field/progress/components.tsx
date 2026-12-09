import { ProgressBar } from "./bar";

/** The bar, filled to the progress. */
export interface IProgressBarRenderProps {
    className: string;
    /** From 0 to 100. */
    percent: number;
    /** The fill's colour; the theme's when left out. */
    color?: string;
}

/** The replaceable pieces of the progress bar. */
export interface IFieldProgressComponents {
    /** Holds the bar and the text. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `Field.Progress.Bar`. */
    onRenderBar: (props: IProgressBarRenderProps) => JSX.Element | null;
    onRenderText: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
}

/** The defaults for {@link IFieldProgressComponents}. */
export const FieldProgressComponents: IFieldProgressComponents = {
    onRender: props => <div {...props} />,
    onRenderBar: props => <ProgressBar {...props} />,
    onRenderText: props => <span {...props} />,
};
