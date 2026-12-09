import { useRerender, useLatest } from "@core";
import { useLabels } from "@labels";
import { IUiCommand } from "@ui";
import { useDataProviderEvents } from "@controls/dataset-control/adapters/root";
import type { IDatasetControl } from "@controls/dataset-control/runtime";
import { useProvidePart, useRuntime } from "@controls/runtime-host";
import { ITaskGridUiSettingsMenuComponents, TaskGridUiSettingsMenu } from "../../ui";
import { useTaskRuntime } from "../root/context";
import { TASK_GRID_LABELS } from "../../labels";
import { TaskSettings } from "../root/settings";

/** Props for `TaskDatasetControl.Settings`. */
export interface ISettingsProps {
    /** The Show hierarchy toggle, on unless set to `false`. */
    enableShowHierarchy?: boolean;
    /** The Hide inactive tasks toggle, on unless set to `false`. */
    enableHideInactiveTasks?: boolean;
    components?: Partial<ITaskGridUiSettingsMenuComponents>;
}

/** A menu of the task grid's toggles, such as Show hierarchy, and those its modules add. */
export const Settings = (props: ISettingsProps) => {
    const taskRuntime = useTaskRuntime();
    const propsRef = useLatest(props);
    const labels = useLabels(TASK_GRID_LABELS);
    const settings = useProvidePart(useRuntime<IDatasetControl>(), 'taskSettings', () => new TaskSettings({ taskRuntime, getProps: () => propsRef.current }));
    const provider = useDataProviderEvents(['onLoading']);
    const { rerender } = useRerender();

    const commands = settings.getSettings().map((setting): IUiCommand => ({
        key: setting.key,
        text: setting.label,
        checked: setting.isChecked,
        onExecute: () => {
            setting.onChange(!setting.isChecked);
            rerender();
        },
    }));

    if (commands.length === 0) {
        return null;
    }
    return <TaskGridUiSettingsMenu
        text={labels.get('taskGrid.settings')}
        commands={commands}
        disabled={provider.isLoading()}
        //reads the settings again as the menu opens
        onMenuOpen={rerender}
        components={props.components} />;
};
