import { HookRegistry, IHookPoint } from "@core";
import type { LabelsOf } from "@labels";
import { TASK_GRID_LABELS } from "../../../labels";
import type { ITaskRuntime } from "../../../runtime";
import { runQuietly } from "../../../runtime/runQuietly";
import type { IControlSettingsProps } from "./ControlSettings";

/** A toggle in `TaskGrid.DatasetControl.Settings`. */
export interface ITaskGridSetting {
    key: string;
    label: string;
    isChecked: boolean;
    onChange: (isChecked: boolean) => void;
}

/** A hook that adds to or changes the toggles `TaskGrid.DatasetControl.Settings` shows. */
export type TaskGridSettingsHook = (settings: ITaskGridSetting[]) => void;

export interface ITaskSettingsHooks {
    /** The toggles the menu shows. */
    readonly toggles: IHookPoint<TaskGridSettingsHook>;
}

/** The toggles of `TaskGrid.DatasetControl.Settings`. */
export interface ITaskSettings {
    readonly hooks: ITaskSettingsHooks;
    /** The toggles the menu shows for its props, after the hooks. */
    getSettings(props: IControlSettingsProps): ITaskGridSetting[];
}

export interface ITaskSettingsParameters {
    taskRuntime: ITaskRuntime;
}

export class TaskSettings implements ITaskSettings {
    private _taskRuntime: ITaskRuntime;
    public readonly hooks = {
        toggles: new HookRegistry<TaskGridSettingsHook>(),
    };

    constructor(parameters: ITaskSettingsParameters) {
        this._taskRuntime = parameters.taskRuntime;
    }

    private get _labels(): LabelsOf<typeof TASK_GRID_LABELS> {
        return this._taskRuntime.getLabels(TASK_GRID_LABELS);
    }

    public getSettings(props: IControlSettingsProps): ITaskGridSetting[] {
        const settings: ITaskGridSetting[] = [];
        if (props.enableShowHierarchy !== false) {
            settings.push({
                key: 'showHierarchy',
                label: this._labels.get('taskGrid.showHierarchy'),
                isChecked: !this._taskRuntime.isFlatList(),
                onChange: isChecked => this._taskRuntime.setFlatList(!isChecked),
            });
        }
        if (props.enableHideInactiveTasks !== false) {
            const provider = this._taskRuntime.getProvider();
            settings.push({
                key: 'hideInactiveTasks',
                label: this._labels.get('taskGrid.hideInactiveTasks'),
                isChecked: provider.areInactiveTasksHidden(),
                onChange: isChecked => { runQuietly(() => provider.setInactiveTasksHidden(isChecked)); },
            });
        }
        this.hooks.toggles.apply(settings);
        return settings;
    }
}
