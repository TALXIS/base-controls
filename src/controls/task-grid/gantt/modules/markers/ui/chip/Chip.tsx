import { useTheme } from "@theme";
import { useMemo } from "react";

import { ChipComponents, IChipComponents } from "./components";
import { getChipStyles } from "./styles";
import { ChipLabel } from "./label";

export interface IChipProps {
    text: string;
    /** What the chip says when pointed at, such as the date. */
    title: string;
    color: string;
    /** Cuts the text off with an ellipsis past this width. */
    maxWidth?: number;
    /** Handed the element whose full width the layer measures. */
    measureRef?: React.Ref<HTMLElement>;
    components?: Partial<IChipComponents>;
}

const ChipRoot = (props: IChipProps) => {
    const components = { ...ChipComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getChipStyles(theme, props.color), [theme, props.color]);

    return components.onRender({ className: styles.chip, text: props.text, title: props.title, color: props.color, maxWidth: props.maxWidth, measureRef: props.measureRef });
};

/** A marker's label on the scale. */
export const Chip = Object.assign(ChipRoot, {
    /** The chip's text, cut off at its width, with its title as a tooltip. */
    Label: ChipLabel,
});
