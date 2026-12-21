import { useTheme } from "@theme";
import type { GanttStatic } from "dhtmlx-gantt";
import { useGantt, useGanttModule } from "../../../../context";
import type { IMarker } from "../../Markers";
import { MarkerChipDirection } from "../../ui/scale";
import { MarkerContext } from "./context";
import { MarkersUi } from "../../ui";

/** Where a marker's chip sits on the scale. */
export interface IMarkerChipPlacement {
    row: number;
    direction: MarkerChipDirection;
    /** Set only when the scale has no room for the whole chip. */
    maxWidth?: number;
}

export interface IMarkerProps {
    marker: IMarker;
    chart: GanttStatic;
    /** Where the marker's date is on the timeline. */
    left: number;
    chip: IMarkerChipPlacement;
    /** The height of one row of chips. */
    rowHeight: number;
    measureRef: React.Ref<HTMLElement>;
}

/** One marker: its line down the timeline and its chip on the scale. */
export const Marker = (props: IMarkerProps) => {
    const { marker, chart, left, chip } = props;
    const gantt = useGantt();
    const components = useGanttModule('markers').getComponents();
    const theme = useTheme();
    const date = marker.date.toDate();
    const scaleHeight = chart.config.scale_height;
    const color = marker.color ?? theme.palette.themePrimary;
    const title = `${marker.text} · ${gantt.getTaskRuntime().getProvider().getFormatting().formatDateShort(date)}`;

    return <MarkerContext.Provider value={{ marker, left }}>
        <MarkersUi.Column left={left} components={components.column}>
            <MarkersUi.Track scaleHeight={scaleHeight} components={components.track}>
                <MarkersUi.Line color={color} lineStyle={marker.lineStyle} components={components.line} />
            </MarkersUi.Track>
            <MarkersUi.Scale scaleHeight={scaleHeight} row={chip.row} rowHeight={props.rowHeight} direction={chip.direction} components={components.scale}>
                <MarkersUi.Chip text={marker.text} title={title} color={color} maxWidth={chip.maxWidth} measureRef={props.measureRef} components={components.chip} />
            </MarkersUi.Scale>
        </MarkersUi.Column>
    </MarkerContext.Provider>;
};
