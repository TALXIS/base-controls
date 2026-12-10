import { useEffect, useState } from "react";
import { useEventEmitter, useRerender } from "@core";
import { useLabels } from "@labels";
import { IZoomSliderComponents } from "../../ui/zoom-slider";
import { useDatasetControl, useDataProviderEvents } from "@controls/dataset-control/adapters/root/context";
import type { IGantt, IGanttEvents } from "../../interfaces";
import type { IGanttZoomingEvents } from "../../zooming";
import { GANTT_LABELS } from "../../labels";
import { TaskGanttUi } from "../../ui";

//fine enough that dragging the slider zooms continuously
const SLIDER_RESOLUTION = 1000;
const BUTTON_STEPS = 12;

export interface IZoomSliderProps {
    components?: Partial<IZoomSliderComponents>;
}

/** The zoom of the `TaskGantt` in the body, for the header. */
export const ZoomSlider = (props: IZoomSliderProps) => {
    const datasetControl = useDatasetControl();
    const provider = useDataProviderEvents(['onLoading']);
    const [gantt, setGantt] = useState<IGantt | undefined>(() => datasetControl.controls.find('gantt'));
    const zooming = gantt?.isChartReady() ? gantt.zooming : undefined;
    const { rerender } = useRerender();
    const labels = useLabels(GANTT_LABELS);

    //the header renders before the body that holds the Gantt
    useEffect(() => datasetControl.controls.observe('gantt', gantt => {
        setGantt(gantt);
        return () => setGantt(undefined);
    }), []);
    useEventEmitter<IGanttEvents>(gantt?.events, 'onChartReady', rerender);
    useEventEmitter<IGanttZoomingEvents>(zooming?.events, 'onZoomChanged', rerender);

    return <TaskGanttUi.ZoomSlider
        ariaLabel={labels.get('gantt.zoomSlider')}
        zoomOutLabel={labels.get('gantt.zoomOut')}
        zoomInLabel={labels.get('gantt.zoomIn')}
        min={0}
        max={SLIDER_RESOLUTION}
        buttonStep={SLIDER_RESOLUTION / BUTTON_STEPS}
        value={Math.round((zooming?.getPosition() ?? 0) * SLIDER_RESOLUTION)}
        disabled={!zooming || provider.isLoading()}
        onChange={value => zooming?.setPosition(value / SLIDER_RESOLUTION)}
        components={props.components} />;
};
