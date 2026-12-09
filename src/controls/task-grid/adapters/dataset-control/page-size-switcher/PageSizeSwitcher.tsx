import type { ComponentProps } from "react";
import { useEventEmitter, useRerender } from "@core";
import { MenuButton } from "@ui";
import { DatasetControl } from "@controls/dataset-control";
import type { ITaskDataProviderEvents } from "../../../runtime/provider";
import { useTaskRuntime } from "../context";

/** Props for `TaskGrid.DatasetControl.PageSizeSwitcher`. */
export interface IPageSizeSwitcherProps extends Omit<ComponentProps<typeof DatasetControl.PageSizeSwitcher>, 'pageSizes'> { }

/** `DatasetControl.PageSizeSwitcher` showing the task count, always disabled. */
export const PageSizeSwitcher = (props: IPageSizeSwitcherProps) => {
    const provider = useTaskRuntime().getProvider();
    const { rerender } = useRerender();
    //a created or deleted task changes the count without a new load
    useEventEmitter<ITaskDataProviderEvents>(provider.taskEvents, 'onTreeChanged', rerender);
    const onRenderButton = props.components?.onRender ?? ((buttonProps: ComponentProps<typeof MenuButton>) => <MenuButton {...buttonProps} />);
    return <DatasetControl.PageSizeSwitcher {...props} components={{ ...props.components, onRender: buttonProps => onRenderButton({ ...buttonProps, disabled: true }) }} />;
};
