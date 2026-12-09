import { useGanttService } from "../../../../context";
import { Gesture } from "../gesture";

/** Ctrl shows the date under the pointer and Ctrl+drag draws a task above that row. */
export const Layer = () => {
    const chart = useGanttService('chart');
    const dragging = useGanttService('dragging');
    return chart && dragging ? <Gesture chart={chart} dragging={dragging} /> : null;
};
