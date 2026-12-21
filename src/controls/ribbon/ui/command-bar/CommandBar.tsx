import { useMemo } from "react";
import { css, useTheme } from "@fluentui/react";
import { IUiCommand } from "@ui/slots";
import { BarCommands } from "./commands";
import { ICommandBarComponents, CommandBarComponents } from "./components";
import { getCommandBarStyles } from "./styles";

export interface ICommandBarProps {
    commands: IUiCommand[];
    /** Which side the commands are drawn against; defaults to `'start'`. */
    align?: 'start' | 'end';
    className?: string;
    components?: Partial<ICommandBarComponents>;
}

const CommandBarRoot = (props: ICommandBarProps) => {
    const components = { ...CommandBarComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getCommandBarStyles(theme), [theme]);
    return components.onRender({
        className: css(styles.ribbon, props.className),
        commands: props.commands,
        align: props.align ?? 'start',
        //a class, not a ribbon selector: menus render outside the ribbon
        imageIconClassName: styles.imageIcon,
    });
};

/** The commands as a command bar, fitted to the width it is given. */
export const CommandBar = Object.assign(CommandBarRoot, {
    Commands: BarCommands,
});
