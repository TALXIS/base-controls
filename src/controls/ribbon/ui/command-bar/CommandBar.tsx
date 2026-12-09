import { useMemo } from "react";
import { css, useTheme } from "@fluentui/react";
import { IUiCommand } from "@ui/slots";
import { IRibbonUiCommandBarComponents, RibbonUiCommandBarComponents } from "./components";
import { getRibbonUiCommandBarStyles } from "./styles";

export interface IRibbonUiCommandBarProps {
    commands: IUiCommand[];
    /** Which side the commands are drawn against; defaults to `'start'`. */
    align?: 'start' | 'end';
    className?: string;
    components?: Partial<IRibbonUiCommandBarComponents>;
}

/** The commands as a command bar, fitted to the width it is given. */
export const RibbonUiCommandBar = (props: IRibbonUiCommandBarProps) => {
    const components = { ...RibbonUiCommandBarComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getRibbonUiCommandBarStyles(theme), [theme]);
    return components.onRender({
        className: css(styles.ribbon, props.className),
        commands: props.commands,
        align: props.align ?? 'start',
        //a class, not a ribbon selector: menus render outside the ribbon
        imageIconClassName: styles.imageIcon,
    });
};
