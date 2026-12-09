import { useMemo } from "react";
import type { IUiPoint } from "@ui";
import { useAppTheme, useTheme } from "@theme";
import { PreviewComponents, IPreviewComponents } from "./components";
import { getPreviewStyles } from "./styles";
import { PreviewRow } from "./row";
import { PreviewSpan } from "./span";
import { PreviewCallout } from "./callout";
import { PreviewText } from "./text";

export interface IPreviewProps {
    /** The row the task goes above, relative to the chart. */
    row?: { top: number; height: number };
    /** The span being drawn, relative to the chart. */
    span?: { left: number; width: number; height: number };
    /** What the callout says, such as the dates of the span. */
    text: string;
    /** Where the callout points: the pointer, or the span's end when there is a span. */
    target: IUiPoint;
    components?: Partial<IPreviewComponents>;
}

const PreviewRoot = (props: IPreviewProps) => {
    const components = { ...PreviewComponents, ...props.components };
    const theme = useTheme();
    const appTheme = useAppTheme();
    const styles = useMemo(() => getPreviewStyles(theme, appTheme), [theme, appTheme]);

    return <>
        {props.row && components.onRenderRow({
            className: styles.row,
            top: props.row.top,
            height: props.row.height,
            children: props.span && components.onRenderSpan({ className: styles.span, ...props.span }),
        })}
        {components.onRenderCallout({
            className: styles.callout,
            anchor: props.target,
            children: components.onRenderText({ className: styles.text, text: props.text }),
        })}
    </>;
};

/** What drawing a task shows: the row, the span drawn so far, and its dates. */
export const Preview = Object.assign(PreviewRoot, {
    /** A box placed over the row. */
    Row: PreviewRow,
    /** A box placed over the span drawn so far. */
    Span: PreviewSpan,
    /** A Fluent callout below and right of the pointer, without a beak. */
    Callout: PreviewCallout,
    /** The callout's text. */
    Text: PreviewText,
});
