import { CommandBar } from "@ui/command-bar";
import { toCommandBarItem } from "@ui/slots";
import type { ICommandBarRenderProps } from "../components";

/** The commands as Fluent command bar items, drawn against `align`. */
export const BarCommands = (props: ICommandBarRenderProps) => <CommandBar className={props.className} align={props.align} items={props.commands.map(command => toCommandBarItem(command, props.imageIconClassName))} />;
