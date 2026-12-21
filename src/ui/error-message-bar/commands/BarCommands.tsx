import { useMemo } from "react";
import { CommandBar } from "../../command-bar";
import { toCommandBarItem } from "../../slots";
import type { IBarCommandsRenderProps } from "../components";
import { getBarCommandsStyles } from "./styles";

const keepAllCommands = () => undefined;

/** The commands as a command bar that never folds them into an overflow menu. */
export const BarCommands = (props: IBarCommandsRenderProps) => {
    const styles = useMemo(() => getBarCommandsStyles(), []);
    return <CommandBar className={props.className} styles={{ root: styles.commandBar }} onReduceData={keepAllCommands} items={props.commands.map(command => toCommandBarItem(command))} />;
};
