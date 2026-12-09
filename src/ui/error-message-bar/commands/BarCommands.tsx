import { CommandBar } from "../../command-bar";
import { toCommandBarItem } from "../../slots";
import type { IBarCommandsRenderProps } from "../components";

/** The commands as a Fluent command bar. */
export const BarCommands = (props: IBarCommandsRenderProps) => <CommandBar className={props.className} items={props.commands.map(command => toCommandBarItem(command))} />;
