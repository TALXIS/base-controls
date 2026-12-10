import { useLatest } from "@core";
import { usePcfContext } from "@pcf";
import { DatasetControl, useDatasetControl } from "@controls/dataset-control";
import type { IDatasetControl, IDatasetControlModule, IDatasetControlProps } from "@controls/dataset-control";
import type { ITaskGridLoadResult } from "../../interfaces";
import type { ITaskViewData, TaskCreatePosition } from "../../runtime/provider";
import { TaskRuntime } from "../../runtime/TaskRuntime";
import type { ITaskRuntime } from "../../runtime/interfaces";
import { TaskRuntimeContext } from "./context";
import { ControlSettings } from "./settings";
import { PageSizeSwitcher } from "./page-size-switcher";
import { ControlRibbon } from "./ribbon";

export interface ITaskDatasetControlProps extends Omit<IDatasetControlProps<ITaskViewData>, 'onLoad' | 'modules'> {
    /** The New command and the add-subtask buttons. */
    enableCreation?: boolean;
    /** Where among its parent's children a new task goes, `first` by default. */
    defaultCreatePosition?: TaskCreatePosition;
    /** The Edit command, and editing tasks in the grid and in their forms. */
    enableEditing?: boolean;
    /** The Delete command. */
    enableDeletion?: boolean;
    /** The control's modules, read on every mount. */
    modules?: IDatasetControlModule[];
    /** Returns the store, field mapping and views on every mount. */
    onLoad: (taskRuntime: ITaskRuntime) => ITaskGridLoadResult | Promise<ITaskGridLoadResult>;
}

const TaskDatasetControlRoot = (props: ITaskDatasetControlProps) => {
    const propsRef = useLatest(props);
    const pcfContext = usePcfContext();

    const taskRuntimeModule: IDatasetControlModule<'taskRuntime'> = {
        name: 'taskRuntime',
        //the task modules read it as they load
        priority: -100,
        onLoad: datasetControl => new TaskRuntime({ datasetControl, pcfContext, getProps: () => propsRef.current }),
        onDestroy: taskRuntime => (taskRuntime as TaskRuntime).destroy(),
    };
    //the task runtime sets up the provider your onLoad returns
    const onLoad = (datasetControl: IDatasetControl<ITaskViewData>) => datasetControl.modules.get('taskRuntime').load();

    const { onLoad: _onLoad, modules = [], enableCreation, defaultCreatePosition, enableEditing, enableDeletion, children, ...datasetControlProps } = props;

    return <DatasetControl.Root {...datasetControlProps} modules={[taskRuntimeModule, ...modules]} onLoad={onLoad}>
        <TaskRuntimeProvider>{children}</TaskRuntimeProvider>
    </DatasetControl.Root>;
};

//the parts render on a ready control, so its task runtime is there
const TaskRuntimeProvider = (props: { children: React.ReactNode }) => {
    const taskRuntime = useDatasetControl().modules.get('taskRuntime');
    return <TaskRuntimeContext.Provider value={taskRuntime}>{props.children}</TaskRuntimeContext.Provider>;
};

/** A DatasetControl of tasks with a `TaskGrid` in its body. */
export const TaskDatasetControl = Object.assign(TaskDatasetControlRoot, {
    /** A menu of the task grid's toggles, such as Show hierarchy. */
    Settings: ControlSettings,
    /** `DatasetControl.PageSizeSwitcher` showing the task count, always disabled. */
    PageSizeSwitcher,
    /** `DatasetControl.Ribbon`, its items passed through `hooks.ribbonCommandUi`. */
    Ribbon: ControlRibbon,
});
