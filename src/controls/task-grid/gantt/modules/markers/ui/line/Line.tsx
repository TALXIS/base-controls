import { useMemo } from "react";
import { getTintColors, useTheme } from "@theme";
import { LineComponents, ILineComponents } from "./components";
import { getLineStyles } from "./styles";
import { LineStroke } from "./stroke";

export type MarkerLineStyle = 'solid' | 'dotted';

export interface ILineProps {
    color: string;
    /** Solid by default. */
    lineStyle?: MarkerLineStyle;
    components?: Partial<ILineComponents>;
}

const LineRoot = (props: ILineProps) => {
    const components = { ...LineComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getLineStyles(), []);
    return components.onRender({ className: styles.line, color: getTintColors(props.color, theme, 'solid').background, lineStyle: props.lineStyle ?? 'solid' });
};

/** A vertical line down the timeline. */
export const Line = Object.assign(LineRoot, {
    /** A solid or dashed stroke in the marker's colour. */
    Stroke: LineStroke,
});
