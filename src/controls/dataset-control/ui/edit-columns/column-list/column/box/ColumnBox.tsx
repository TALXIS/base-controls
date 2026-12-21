import { ThemeProvider, useTheme, useThemeBuilder } from "@theme";
import type { IListColumnRenderProps } from "../components";

/** The dragged element, themed like a pressed button. */
export const ColumnBox = (props: IListColumnRenderProps) => {
    const theme = useTheme();
    const columnTheme = useThemeBuilder({ colors: { primary: theme.palette.themePrimary, background: theme.semanticColors.buttonBackgroundPressed, text: theme.semanticColors.bodyText } });
    return <ThemeProvider theme={columnTheme} className={props.className} ref={props.rootRef} data-column-name={props.columnName} style={props.style} {...props.dragProps}>
        {props.children}
    </ThemeProvider>;
};
