import { css } from "@fluentui/react";
import { CommandBar } from "@legacy";
import { toCommandBarItem } from "@ui";
import type { IColumnCommandsRenderProps } from "../components";

/** The commands at the far end of a command bar, run on mouse up. */
export const ColumnCommands = (props: IColumnCommandsRenderProps) => <CommandBar styles={{ root: css(props.className) }} items={[]} farItems={props.commands.map(command => ({
    ...toCommandBarItem(command),
    //dnd-kit swallows the click
    onClick: undefined,
    onMouseUp: command.onExecute && (() => command.onExecute!()),
}))} />;
