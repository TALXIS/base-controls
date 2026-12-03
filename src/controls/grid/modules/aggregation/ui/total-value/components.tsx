/** What a piece of a total is handed. */
export interface IAggregationUiTotalValueTextRenderProps {
    className: string;
    text?: string;
}

/** The replaceable pieces of what a total reads as. */
export interface IAggregationUiTotalValueComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** What the total is of, drawn only when there is a label. */
    onRenderLabel: (props: IAggregationUiTotalValueTextRenderProps) => JSX.Element | null;
    /** The total, formatted. */
    onRenderValue: (props: IAggregationUiTotalValueTextRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IAggregationUiTotalValueComponents}. */
export const AggregationUiTotalValueComponents: IAggregationUiTotalValueComponents = {
    onRender: props => <div {...props} />,
    onRenderLabel: props => <span className={props.className}>{props.text}</span>,
    onRenderValue: props => <span className={props.className}>{props.text}</span>,
};
