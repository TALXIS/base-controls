import { useTheme } from "@theme";
import { ReactNode, Ref, useMemo } from "react";
import { IStyle } from "@fluentui/react";
import { ChartComponents, IChartComponents } from "./components";
import { getChartStyles } from "./styles";

export interface IChartProps {
    chartRef: Ref<HTMLDivElement>;
    /** Merged onto the chart, after its own styles. */
    moduleStyles: IStyle[];
    /** Laid over the chart. */
    children?: ReactNode;
    components?: Partial<IChartComponents>;
}

/** The area the chart is drawn into, themed for the library's own markup. */
export const Chart = (props: IChartProps) => {
    const components = { ...ChartComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getChartStyles(theme, props.moduleStyles), [theme, props.moduleStyles]);

    return components.onRender({
        className: styles.root,
        children: <>
            {components.onRenderChart({ className: styles.chart, chartRef: props.chartRef })}
            {props.children}
        </>,
    });
};
