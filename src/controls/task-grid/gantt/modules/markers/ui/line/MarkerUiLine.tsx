import { useMemo } from "react";
import { getTintColors, useTheme } from "@theme";
import { MarkerUiLineComponents, IMarkerUiLineComponents } from "./components";
import { getMarkerUiLineStyles } from "./styles";

export type MarkerLineStyle = 'solid' | 'dotted';

export interface IMarkerUiLineProps {
    color: string;
    /** Dotted by default. */
    lineStyle?: MarkerLineStyle;
    components?: Partial<IMarkerUiLineComponents>;
}

/** A vertical line down the timeline. */
export const MarkerUiLine = (props: IMarkerUiLineProps) => {
    const components = { ...MarkerUiLineComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getMarkerUiLineStyles(), []);
    return components.onRender({ className: styles.line, color: getTintColors(props.color, theme, 'solid').background, lineStyle: props.lineStyle ?? 'dotted' });
};
