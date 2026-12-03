import { useTheme } from "@theme";
import { useMemo } from "react";
import type { ILookupManyUiSelectOptionRenderProps } from "../lookup-many-select";
import { getReferenceDataValue } from "../lookup-many-pill/getReferenceDataValue";
import { getLookupManyUiColorfulOptionStyles } from "./styles";

/** Props for {@link LookupManyUiColorfulOption}. */
export interface ILookupManyUiColorfulOptionProps extends ILookupManyUiSelectOptionRenderProps {
    /** The record field holding its colour, `color` by default. */
    colorPropertyName?: string;
}

/** A record offered with a dot in its colour. */
export const LookupManyUiColorfulOption = (props: ILookupManyUiColorfulOptionProps) => {
    const theme = useTheme();
    const color = getReferenceDataValue(props.reference, props.colorPropertyName ?? 'color') ?? theme.palette.neutralLight;
    const styles = useMemo(() => getLookupManyUiColorfulOptionStyles(color), [color]);
    return <span className={styles.option}>{props.text}</span>;
};
