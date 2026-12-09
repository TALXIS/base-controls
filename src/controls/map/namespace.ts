import { MapRoot } from './Map';
import { Popup } from './adapters/popup';
import { Markers } from './adapters/markers';
import { GoogleMapsNamespace } from './modules/google-maps/namespace';
import { LeafletNamespace } from './modules/leaflet/namespace';
import { MapUi } from './ui';

/** Shows the records of the DatasetControl around it as pins, drawn by its library module. */
export const Map = Object.assign(MapRoot, {
    /** What a pin's popup shows, with the parts it is composed of; each reads the pin's record. */
    Popup,
    /** Draws its children once for each record with a position, inside that record's context. */
    Markers,
    /** A `Map` drawn with the Google Maps JavaScript API, with its parts. */
    GoogleMaps: GoogleMapsNamespace,
    /** A `Map` drawn with Leaflet, with its parts. */
    Leaflet: LeafletNamespace,
    /** The map's parts as plain UI, with no map behind them. */
    Ui: MapUi,
});

/** The parts of the map, attached to the map itself. */
export type IMapParts = Omit<typeof Map, keyof typeof MapRoot>;

/** Shows the records of the DatasetControl around it as pins, with its parts. */
export type IMapNamespace = typeof Map;
