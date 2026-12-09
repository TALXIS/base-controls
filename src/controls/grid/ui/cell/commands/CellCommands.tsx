import { useMemo } from "react";
import { getClassNames, IAlignment } from "@core";
import { useTheme } from "@theme";
import type { IUiCommand } from "@ui";
import { CellUiCommandsComponents, ICellUiCommandsComponents } from "./components";
import { CELL_COMMANDS_CLASS, getCellUiCommandsStyles } from "./styles";

export interface ICellUiCommandsProps {
    commands: IUiCommand[];
    /** The ones that live in the overflow menu however much room the cell has. */
    overflowCommands?: IUiCommand[];
    /** Where the buttons sit in the width the bar takes. */
    alignment?: IAlignment;
    className?: string;
    components?: Partial<ICellUiCommandsComponents>;
}

/** The commands a cell offers, drawn to fit the row it is in. */
export const CellUiCommands = (props: ICellUiCommandsProps) => {
    const { alignment = 'left', commands, overflowCommands = [] } = props;
    const components = { ...CellUiCommandsComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getCellUiCommandsStyles(alignment, theme), [alignment, theme]);

    if (commands.length === 0 && overflowCommands.length === 0) {
        return null;
    }

    return components.onRender({
        className: getClassNames([CELL_COMMANDS_CLASS, styles.commandsRoot, props.className]),
        children: components.onRenderCommandBar({ className: styles.commandBar, commands, overflowCommands, imageIconClassName: styles.imageIcon }),
    });
};
