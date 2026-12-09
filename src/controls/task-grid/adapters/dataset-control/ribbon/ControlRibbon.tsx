import type { ComponentProps } from "react";
import { Ribbon as SharedRibbon } from "@controls/ribbon";
import { DatasetControl } from "@controls/dataset-control";
import { useTaskRuntime } from "../context";

/** Props for `TaskGrid.DatasetControl.Ribbon`. */
export type IControlRibbonProps = ComponentProps<typeof DatasetControl.Ribbon>;

/** `DatasetControl.Ribbon`, its items passed through the task grid's ribbon command UI hooks. */
export const ControlRibbon = (props: IControlRibbonProps) => {
    const runtime = useTaskRuntime();
    const onRender = props.components?.commandBar?.onRender ?? ((commandBarProps: ComponentProps<typeof SharedRibbon.Ui.CommandBar.Commands>) => <SharedRibbon.Ui.CommandBar.Commands {...commandBarProps} />);
    return <DatasetControl.Ribbon {...props} components={{ ...props.components, commandBar: { ...props.components?.commandBar, onRender: commandBarProps => onRender({ ...commandBarProps, commands: runtime.getRibbonCommands(commandBarProps.commands) }) } }} />;
};
