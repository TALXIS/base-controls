/** The bar, filled to the progress. */
export interface IFieldProgressBarRenderProps {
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
    onRenderBar: (props: IFieldProgressBarRenderProps) => JSX.Element | null;
    onRenderText: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
}

/** The defaults for {@link IFieldProgressComponents}. */
export const FieldProgressComponents: IFieldProgressComponents = {
    onRender: props => <div {...props} />,
    onRenderBar: props => <div className={props.className} style={{ '--progress-percent': `${props.percent}%`, '--progress-color': props.color } as React.CSSProperties} />,
    onRenderText: props => <span {...props} />,
};
