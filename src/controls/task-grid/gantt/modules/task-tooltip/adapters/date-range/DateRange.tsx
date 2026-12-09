import { IFieldDateRangeComponents, Field } from "@ui";
import { useTaskTooltip } from "../surface/context";

export interface IDateRangeProps {
    components?: Partial<IFieldDateRangeComponents>;
}

/** The task's start, end and duration as the timeline draws them, not as the record holds them. */
export const DateRange = (props: IDateRangeProps) => {
    const { gantt, span, milestone, duration } = useTaskTooltip();
    const schedule = gantt.services.get('schedule');
    const range = span ? schedule.formatSpan(span).range : milestone && schedule.formatDate(milestone.date, milestone.edges[0]);
    if (!range) {
        return null;
    }
    const formattedDuration = duration !== undefined ? schedule.formatDuration(duration) : undefined;
    return <Field.DateRange range={range} duration={formattedDuration} components={props.components} />;
};
