import { CommandBar } from "@legacy";
import { toCommandBarItem } from "@ui";
import type { IPanelCommandsRenderProps } from "../components";

/** The commands as a command bar; nothing without any. */
export const PanelCommands = (props: IPanelCommandsRenderProps) => props.commands.length > 0 ? <CommandBar className={props.className} items={props.commands.map(command => toCommandBarItem(command))} /> : null;
