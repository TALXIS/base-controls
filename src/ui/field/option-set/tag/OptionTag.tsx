import { useMemo } from "react";
import { mergeStyles, Text } from "@fluentui/react";
import { useTheme } from "@theme";
import type { IFieldOptionSetRenderProps } from "../components";
import { getOptionTagStyles } from "./styles";

/** An option's label in the theme's text colour, over a tint of the option's own. */
export const OptionTag = (props: IFieldOptionSetRenderProps) => {
    const theme = useTheme();
    const styles = useMemo(() => getOptionTagStyles(theme, props.color), [theme, props.color]);
    return <Text className={mergeStyles(styles.optionTag, props.className)}>{props.children}</Text>;
};
