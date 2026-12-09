import { useEventEmitter, useRerender } from "@core";
import { useGanttService } from "../../context";
import type { IGanttOverlayEvents } from "../../overlay";
import { IOverlayComponents } from "../../ui/overlay";
import { TaskGanttUi } from "../../ui";

export interface IOverlayLayerProps {
    components?: Partial<IOverlayComponents>;
}

/** Draws the cover over the Gantt while the `overlay` service has it shown. */
export const OverlayLayer = (props: IOverlayLayerProps) => {
    const overlay = useGanttService('overlay');
    const { rerender } = useRerender();

    useEventEmitter<IGanttOverlayEvents>(overlay.events, 'onVisibilityChanged', rerender);

    return overlay.isVisible() ? <TaskGanttUi.Overlay components={props.components} /> : null;
};
