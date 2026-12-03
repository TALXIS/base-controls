/** What the chart is drawn into is handed. */
export interface IGanttUiChartChartRenderProps {
    className: string;
    /** The element the chart library draws into. */
    chartRef: React.Ref<HTMLDivElement>;
}

/** The replaceable pieces of the Gantt's chart area. */
export interface IGanttUiChartComponents {
    /** Holds the chart and what is laid over it. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderChart: (props: IGanttUiChartChartRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IGanttUiChartComponents}. */
export const GanttUiChartComponents: IGanttUiChartComponents = {
    onRender: props => <div {...props} />,
    onRenderChart: props => <div ref={props.chartRef} className={props.className} />,
};
