import { Chart } from './chart';
import { Overlay } from './overlay';
import { Skeleton } from './skeleton';
import { ZoomSlider } from './zoom-slider';
import { ZoomButton } from './zoom-slider/zoom-button';
import { Split } from './split';
import { TooltipCallout } from './tooltip/callout';

export const TaskGanttUi = {
    /** The area the chart is drawn into. */
    Chart,
    /** A translucent cover that blocks the chart beneath it. */
    Overlay,
    /** What stands in for the Gantt while it loads, with the `Shimmer` its slot draws. */
    Skeleton,
    /** The zoom slider, with the `Slider` and `ZoomButton` its slots draw. */
    ZoomSlider,
    /** The grid's and the Gantt's panes side by side, with the `Group`, `Pane` and `Handle` its slots draw. */
    Split,
    /** What the Gantt's tooltips are drawn in. */
    Tooltip: {
        /** The callout a tooltip is drawn in, next to a point, with the `Popup` its slot draws. */
        Callout: TooltipCallout,
    },
};

/** The Gantt's parts as plain UI, with no runtime behind them. */
export type ITaskGanttUi = typeof TaskGanttUi;
