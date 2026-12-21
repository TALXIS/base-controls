import { useRerender } from "@core";
import { useLabels } from "@labels";
import { IUiCommand } from "@ui";
import { useDataProviderEvents } from "@controls/dataset-control/adapters/root";
import { IControlSettingsComponents } from "../../../ui/dataset-control/settings";
import { useTaskRuntime } from "../context";
import { TASK_GRID_LABELS } from "../../../labels";
import { TaskGridUi } from "../../../ui";

/** Props for `TaskGrid.DatasetControl.Settings`. */
export interface IControlSettingsProps {
    /** The Show hierarchy toggle, on unless set to `false`. */
    enableShowHierarchy?: boolean;
    /** The Hide inactive tasks toggle, on unless set to `false`. */
    enableHideInactiveTasks?: boolean;
    components?: Partial<IControlSettingsComponents>;
}

/** A menu of the task grid's toggles, such as Show hierarchy, and those its modules add. */
export const ControlSettings = (props: IControlSettingsProps) => {
    const taskRuntime = useTaskRuntime();
    const labels = useLabels(TASK_GRID_LABELS);
    const provider = useDataProviderEvents(['onLoading']);
    const { rerender } = useRerender();

    const commands = taskRuntime.settings.getSettings(props).map((setting): IUiCommand => ({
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
    return <TaskGridUi.DatasetControl.Settings
        text={labels.get('taskGrid.settings')}
        commands={commands}
        disabled={provider.isLoading()}
        //reads the settings again as the menu opens
        onMenuOpen={rerender}
        components={props.components} />;
};
