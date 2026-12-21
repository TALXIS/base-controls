import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useEventEmitter, useRerender } from "@core";
import { useGanttModule, useGanttService } from "../../../../context";
import { MARKERS_MOUNT_POINT_CLASS } from "../../classNames";
import type { IMarker, IMarkersEvents } from "../../Markers";
import type { MarkerChipDirection } from "../../ui/scale";
import { IMarkerChipPlacement, Marker } from "../marker";
import { MarkersUi } from "../../ui";

interface IChipSizes {
    widths: Map<string, number>;
    height: number;
}

interface IChipSpan {
    id: string;
    left: number;
    width: number;
}

interface IChipRow {
    end: number;
    last?: { id: string; start: number; direction: MarkerChipDirection };
}

/** The markers over the timeline, inside the chart so they scroll with it. */
export const Layer = () => {
    const markers = useGanttModule('markers');
    const chart = useGanttService('chart');
    const [mountPoint] = useState(createMountPoint);
    const [chipElements] = useState(() => new Map<string, HTMLElement>());
    const [chipSizes, setChipSizes] = useState<IChipSizes>({ widths: new Map(), height: 0 });
    const previousPlacements = useRef(new Map<string, IMarkerChipPlacement>());
    const { rerender } = useRerender();

    useEventEmitter<IMarkersEvents>(markers.events, 'onMarkersChanged', rerender);

    //the chart rebuilds what it owns on every render
    useEffect(() => {
        if (!chart) {
            return;
        }
        const place = () => {
            if (mountPoint.parentElement !== chart.$task) {
                chart.$task.appendChild(mountPoint);
            }
            rerender();
            return true;
        };
        const eventId = chart.attachEvent('onGanttRender', place);
        place();
        return () => chart.detachEvent(eventId);
    }, [chart]);

    useLayoutEffect(() => {
        const sizes = measureChips(chipElements);
        if (sizes.height !== chipSizes.height || sizes.widths.size !== chipSizes.widths.size || [...sizes.widths].some(([id, width]) => chipSizes.widths.get(id) !== width)) {
            setChipSizes(sizes);
        }
    });

    if (!chart) {
        return null;
    }
    const getMeasureRef = (id: string) => (element: HTMLElement | null) => element ? chipElements.set(id, element) : chipElements.delete(id);
    const placed = markers.getMarkers()
        .map(marker => ({ marker, left: chart.posFromDate(getLineDate(marker)) }))
        .sort((first, second) => first.left - second.left);
    const rowHeight = chipSizes.height + CHIP_GAP;
    const rowCount = chipSizes.height ? Math.max(Math.floor((chart.config.scale_height + CHIP_GAP) / rowHeight), 1) : 1;
    const placements = placeChips(placed.map(({ marker, left }) => ({ id: marker.id, left, width: chipSizes.widths.get(marker.id) ?? 0 })), rowCount, previousPlacements.current);
    if (chipSizes.height) {
        previousPlacements.current = placements;
    }
    return createPortal(<MarkersUi.Layer components={markers.getComponents().layer}>
        {placed.map(({ marker, left }) => <Marker
            key={marker.id}
            marker={marker}
            chart={chart}
            left={left}
            chip={placements.get(marker.id)!}
            rowHeight={rowHeight}
            measureRef={getMeasureRef(marker.id)} />)}
    </MarkersUi.Layer>, mountPoint);
};

const CHIP_GAP = 2;

//scrollWidth is the text's full width even while maxWidth cuts it off
const measureChips = (chipElements: Map<string, HTMLElement>): IChipSizes => {
    const elements = [...chipElements];
    return {
        widths: new Map(elements.map(([id, element]) => [id, element.scrollWidth])),
        //a taller custom chip overhangs its row
        height: elements.length ? Math.min(...elements.map(([, element]) => element.offsetHeight)) : 0,
    };
};

//a chip stays where it was while it fits, so zooming does not reshuffle the scale
const placeChips = (chips: IChipSpan[], rowCount: number, previous: Map<string, IMarkerChipPlacement>): Map<string, IMarkerChipPlacement> => {
    const placements = new Map<string, IMarkerChipPlacement>();
    const rows: IChipRow[] = Array.from({ length: rowCount }, () => ({ end: -Infinity }));
    const fits = (chip: IChipSpan, row: number, direction: MarkerChipDirection) => direction === 'right'
        ? rows[row].end + CHIP_GAP <= chip.left
        : chip.left >= chip.width && rows[row].end + CHIP_GAP <= chip.left - chip.width;
    const findRow = (chip: IChipSpan, direction: MarkerChipDirection) => rows.findIndex((_, row) => fits(chip, row, direction));
    const place = (chip: IChipSpan, row: number, direction: MarkerChipDirection) => {
        placements.set(chip.id, { row, direction });
        rows[row] = direction === 'right'
            ? { end: chip.left + chip.width, last: { id: chip.id, start: chip.left, direction } }
            : { end: chip.left, last: { id: chip.id, start: chip.left - chip.width, direction } };
    };
    chips.forEach((chip, index) => {
        const next = chips[index + 1];
        const kept = previous.get(chip.id);
        const rightRow = findRow(chip, 'right');
        const leftRow = findRow(chip, 'left');
        const coversNext = !!next && chip.left + chip.width + CHIP_GAP > next.left;
        const isKeptBlocking = kept?.direction === 'right' && coversNext && leftRow !== -1;
        if (kept && kept.row < rowCount && fits(chip, kept.row, kept.direction) && !isKeptBlocking) {
            place(chip, kept.row, kept.direction);
        }
        else if (leftRow !== -1 && (rightRow === -1 || coversNext)) {
            place(chip, leftRow, 'left');
        }
        else if (rightRow !== -1) {
            place(chip, rightRow, 'right');
        }
        else {
            const row = kept && kept.row < rowCount ? kept.row : getRoomiestRow(rows);
            const { last } = rows[row];
            //a chip with no row to fit in cuts off the one before it
            if (last?.direction === 'right') {
                placements.get(last.id)!.maxWidth = Math.max(chip.left - last.start - CHIP_GAP, 0);
            }
            place(chip, row, 'right');
        }
    });
    return placements;
};

const getRoomiestRow = (rows: IChipRow[]): number => rows.reduce((best, row, index) => row.end < rows[best].end ? index : best, 0);

const createMountPoint = (): HTMLDivElement => {
    const mountPoint = document.createElement('div');
    mountPoint.className = MARKERS_MOUNT_POINT_CLASS;
    return mountPoint;
};

//a day's end is the next day's start
const getLineDate = (marker: IMarker): Date => (marker.edge === 'end' ? marker.date.add(1, 'day').startOf('day') : marker.date).toDate();
