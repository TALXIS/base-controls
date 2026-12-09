import { Layer } from './layer';
import { Column } from './column';
import { Track } from './track';
import { Scale } from './scale';
import { Line } from './line';
import { Chip } from './chip';

export type { MarkerChipDirection } from './scale';
export type { MarkerLineStyle } from './line';

export const MarkersUi = {
    /** A layer over the timeline, above the bars, that lets the pointer through. */
    Layer,
    /** A zero-width column at a date, down the whole timeline, with the `Box` its slot draws. */
    Column,
    /** The part of a column below the scale, where the line runs, with the `Box` its slot draws. */
    Track,
    /** The part of a column on the scale, where the chip sits, with the `Box` its slot draws. */
    Scale,
    /** A vertical line down the timeline, with the `Stroke` its slot draws. */
    Line,
    /** A marker's label on the scale, with the `Label` its slot draws. */
    Chip,
};

/** What the markers module draws, with no runtime behind it. */
export type IMarkersUi = typeof MarkersUi;
