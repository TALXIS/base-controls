/** What the chart is drawn into is handed. */
export interface IChartElementRenderProps {
    className: string;
    /** The element the chart library draws into. */
    chartRef: React.Ref<HTMLDivElement>;
}

/** The replaceable pieces of the Gantt's chart area. */
export interface IChartComponents {
    /** Holds the chart and what is laid over it. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderChart: (props: IChartElementRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IChartComponents}. */
export const ChartComponents: IChartComponents = {
    onRender: props => <div {...props} />,
    onRenderChart: props => <div ref={props.chartRef} className={props.className} />,
};
