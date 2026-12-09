import { TaskTooltipSurface } from "./adapters/surface";
import { Renderer } from "./adapters/renderer";
import { Callout } from "./adapters/callout";
import { Header } from "./adapters/header";
import { FieldList } from "./adapters/field-list";
import { Field } from "./adapters/field";
import { StartDate } from "./adapters/start-date";
import { EndDate } from "./adapters/end-date";
import { Duration } from "./adapters/duration";
import { DateRange } from "./adapters/date-range";
import { Progress } from "./adapters/progress";
import { TaskTooltipUi } from "./ui";

export const TaskTooltipNamespace = Object.assign(TaskTooltipSurface, {
    /** The default tooltip, built from the parts below. */
    Renderer,
    /** The callout next to the pointer. */
    Callout,
    /** The task's name, after the colour of its status. */
    Header,
    /** Holds the fields, one under another. */
    FieldList,
    /** Any column of the task. */
    Field,
    /** The start from the timeline, which runs ahead of the record while the bar is dragged. */
    StartDate,
    /** The end from the timeline, which runs ahead of the record while the bar is dragged. */
    EndDate,
    /** The duration from the timeline's start and end. */
    Duration,
    /** The start, end and duration from the timeline, on one line. */
    DateRange,
    /** The mapped `percentComplete` as a bar. */
    Progress,
    /** The pieces a task tooltip is built from besides its adapters. */
    Ui: TaskTooltipUi,
});

/** The parts a task tooltip is composed of; the module draws them for the hovered or dragged bar. */
export type ITaskTooltipParts = Omit<typeof TaskTooltipNamespace, keyof typeof TaskTooltipSurface>;

/** Finds the bar under the pointer or being dragged and draws its tooltip, with the parts it is composed of. */
export type ITaskTooltipNamespace = typeof TaskTooltipNamespace;
