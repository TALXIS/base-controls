import { useLabels } from "@labels";
import { TASK_TOOLTIP_LABELS } from "../../labels";
import { IFieldValueComponents, Field } from "@ui";
import { useTaskTooltip } from "../surface/context";

export interface IDurationProps {
    /** Defaults to `Clock`. */
    iconName?: string;
    components?: Partial<IFieldValueComponents>;
}

/** How long the task takes, estimated from its bar while it is dragged. */
export const Duration = (props: IDurationProps) => {
    const { gantt, duration } = useTaskTooltip();
    const labels = useLabels(TASK_TOOLTIP_LABELS);
    if (duration === undefined) {
        return null;
    }
    const text = gantt.services.get('schedule').formatDuration(duration);
    return <Field.Value label={labels.get('taskTooltip.duration')} iconName={props.iconName ?? 'Clock'} components={props.components}>{text}</Field.Value>;
};
