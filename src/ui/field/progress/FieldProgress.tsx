import { useTheme } from "@theme";
import { useMemo } from "react";

import { IFieldProgressComponents, FieldProgressComponents } from "./components";
import { getFieldProgressStyles } from "./styles";
import { ProgressBar } from "./bar";

export interface IFieldProgressProps {
    /** From 0 to 100. */
    percent: number;
    /** Such as `40%`. */
    text: string;
    /** The fill's colour, the theme's by default. */
    color?: string;
    components?: Partial<IFieldProgressComponents>;
}

const FieldProgressRoot = (props: IFieldProgressProps) => {
    const components = { ...FieldProgressComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getFieldProgressStyles(theme), [theme]);
    const percent = Math.min(100, Math.max(0, props.percent));

    return components.onRender({
        className: styles.progress,
        children: <>
            {components.onRenderBar({ className: styles.bar, percent, color: props.color })}
            {components.onRenderText({ className: styles.text, children: props.text })}
        </>,
    });
};

/** A bar filled to the progress, with the progress after it. */
export const FieldProgress = Object.assign(FieldProgressRoot, {
    Bar: ProgressBar,
});
