import { LeafletMap } from './map';
import { TileLayer } from './map/tile-layer';
import { Popup } from './popup';

export const LeafletUi = {
    /** A Leaflet map over a tile layer, with the `Container` and `TileLayer` its slots draw. */
    Map: LeafletMap,
    /** Leaflet's popup drawn as a Fluent callout, with the `Window` its slot draws. */
    Popup,
};

/** The Leaflet map as plain UI, with no runtime behind it. */
export type ILeafletUi = typeof LeafletUi;
