import type { ComponentProps } from "react";
import { useEventEmitter, useRerender } from "@core";
import { DatasetControl } from "@controls/dataset-control";
import type { ITaskDataProviderEvents } from "../../../runtime/provider";
import { useTaskRuntime } from "../context";

/** Props for `TaskGrid.DatasetControl.PageSizeSwitcher`. */
export interface IPageSizeSwitcherProps extends Omit<ComponentProps<typeof DatasetControl.PageSizeSwitcher>, 'pageSizes' | 'enablePageSizeChange'> { }

/** `DatasetControl.PageSizeSwitcher` showing the task count as text. */
export const PageSizeSwitcher = (props: IPageSizeSwitcherProps) => {
    const provider = useTaskRuntime().getProvider();
    const { rerender } = useRerender();
    //a created or deleted task changes the count without a new load
    useEventEmitter<ITaskDataProviderEvents>(provider.taskEvents, 'onTreeChanged', rerender);
    return <DatasetControl.PageSizeSwitcher {...props} enablePageSizeChange={false} />;
};
