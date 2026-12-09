import { IFieldValueComponents, Field } from "@ui";
import { useTaskTooltip } from "../surface/context";

export interface IStartDateProps {
    /** Defaults to `Calendar`. */
    iconName?: string;
    components?: Partial<IFieldValueComponents>;
}

/** The task's start as the timeline draws it, not as the record holds it. */
export const StartDate = (props: IStartDateProps) => {
    const { gantt, span, milestone } = useTaskTooltip();
    const schedule = gantt.services.get('schedule');
    const text = span ? schedule.formatSpan(span).start : milestone?.edges.includes('start') && schedule.formatDate(milestone.date, 'start');
    if (!text) {
        return null;
    }
    return <Field.Value label={schedule.getColumnLabels().start} iconName={props.iconName ?? 'Calendar'} components={props.components}>{text}</Field.Value>;
};
