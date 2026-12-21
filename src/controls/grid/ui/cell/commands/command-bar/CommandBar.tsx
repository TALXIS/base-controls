import { CommandBar as SharedCommandBar, toCommandBarItem } from "@ui";
import type { ICommandBarRenderProps } from "../components";

/** A command bar of the cell's commands, the overflow ones in its menu. */
export const CommandBar = (props: ICommandBarRenderProps) => <SharedCommandBar
    className={props.className}
    items={props.commands.map(command => toCommandBarItem(command, props.imageIconClassName))}
    overflowItems={props.overflowCommands.map(command => toCommandBarItem(command, props.imageIconClassName))} />;
