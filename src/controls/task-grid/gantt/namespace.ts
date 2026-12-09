import { TaskGanttRoot } from "./TaskGantt";
import { ZoomSlider } from "./adapters/zoom-slider";
import { Split } from "./adapters/split";
import { OverlayLayer } from "./adapters/overlay-layer";
import { SkeletonLayer } from "./adapters/skeleton-layer";
import { MarkersNamespace } from "./modules/markers/namespace";
import { NonWorkingDaysNamespace } from "./modules/non-working-days/namespace";
import { TaskDrawingNamespace } from "./modules/task-drawing/namespace";
import { TaskSelectionNamespace } from "./modules/task-selection/namespace";
import { TaskTooltipNamespace } from "./modules/task-tooltip/namespace";
import { LinksNamespace } from "./modules/links/namespace";
import { TaskGanttUi } from "./ui";

/** The tasks of a `TaskGrid.DatasetControl` on a timeline, row for row with the `TaskGrid`. */
export const TaskGantt = Object.assign(TaskGanttRoot, {
    /** The Gantt's zoom, for the header. */
    ZoomSlider,
    /** The grid and the Gantt side by side, for the body. */
    Split,
    /** Draws the cover over the Gantt while the `overlay` service has it shown. */
    OverlayLayer,
    /** Covers the chart with the skeleton until it is drawn. */
    SkeletonLayer,
    /** The markers of the markers module, over the timeline. */
    Markers: MarkersNamespace,
    /** The scale tooltip of the non-working days module. */
    NonWorkingDays: NonWorkingDaysNamespace,
    /** The gesture and preview of the task drawing module. */
    TaskDrawing: TaskDrawingNamespace,
    /** The selection band of the task selection module. */
    TaskSelection: TaskSelectionNamespace,
    /** The task tooltip module's tooltip, with the parts it is composed of. */
    TaskTooltip: TaskTooltipNamespace,
    /** The links module's dependency tooltip, with the parts it is composed of. */
    Links: LinksNamespace,
    /** The Gantt's parts as plain UI, with no runtime behind them. */
    Ui: TaskGanttUi,
});

/** The parts of the Gantt, attached to the Gantt itself. */
export type ITaskGanttParts = Omit<typeof TaskGantt, keyof typeof TaskGanttRoot>;

/** The tasks of a `TaskGrid.DatasetControl` on a timeline, with the parts it is drawn from. */
export type ITaskGanttNamespace = typeof TaskGantt;
