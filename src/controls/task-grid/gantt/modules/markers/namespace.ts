import { Marker } from './adapters/marker';
import { Layer } from './adapters/layer';
import { MarkersUi } from './ui';

export const MarkersNamespace = {
    /** One marker: its line down the timeline and its chip on the scale. */
    Marker,
    /** The markers over the timeline, inside the chart so they scroll with it. */
    Layer,
    /** The markers module's parts as plain UI, with no runtime behind them. */
    Ui: MarkersUi,
};

/** What the markers module draws, as adapters and as plain UI. */
export type IMarkersNamespace = typeof MarkersNamespace;
