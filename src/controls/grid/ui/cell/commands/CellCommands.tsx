import { useMemo } from "react";
import { getClassNames, IAlignment } from "@core";
import { useTheme } from "@theme";
import type { IUiCommand } from "@ui";
import { CellCommandsComponents, ICellCommandsComponents } from "./components";
import { CELL_COMMANDS_CLASS, getCellCommandsStyles } from "./styles";
import { CommandBar } from "./command-bar";

export interface ICellCommandsProps {
    commands: IUiCommand[];
    /** The ones that live in the overflow menu however much room the cell has. */
    overflowCommands?: IUiCommand[];
    /** Where the buttons sit in the width the bar takes. */
    alignment?: IAlignment;
    className?: string;
    components?: Partial<ICellCommandsComponents>;
}

const CellCommandsRoot = (props: ICellCommandsProps) => {
    const { alignment = 'left', commands, overflowCommands = [] } = props;
    const components = { ...CellCommandsComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getCellCommandsStyles(alignment, theme), [alignment, theme]);

    if (commands.length === 0 && overflowCommands.length === 0) {
        return null;
    }

    return components.onRender({
        className: getClassNames([CELL_COMMANDS_CLASS, styles.commandsRoot, props.className]),
        children: components.onRenderCommandBar({ className: styles.commandBar, commands, overflowCommands, imageIconClassName: styles.imageIcon }),
    });
};

/** The commands a cell offers, drawn to fit the row it is in. */
export const CellCommands = Object.assign(CellCommandsRoot, {
    CommandBar,
});
