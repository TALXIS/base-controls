import { useTheme } from "@theme";
import { useMemo } from "react";
import type { ISelectOptionRenderProps } from "..";
import { getReferenceDataValue } from "../../../getReferenceDataValue";
import { getColorfulOptionStyles } from "./styles";

/** Props for {@link ColorfulOption}. */
export interface IColorfulOptionProps extends ISelectOptionRenderProps {
    /** The record field holding its colour, `color` by default. */
    colorPropertyName?: string;
}

/** A record offered with a dot in its colour. */
export const ColorfulOption = (props: IColorfulOptionProps) => {
    const theme = useTheme();
    const color = getReferenceDataValue(props.reference, props.colorPropertyName ?? 'color') ?? theme.palette.neutralLight;
    const styles = useMemo(() => getColorfulOptionStyles(color), [color]);
    return <span className={styles.option}>{props.text}</span>;
};
