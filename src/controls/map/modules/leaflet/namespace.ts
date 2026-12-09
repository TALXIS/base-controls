import { LeafletRoot } from './LeafletRoot';
import { LeafletAdapter } from './adapters/map';
import { Markers } from './adapters/markers';
import { LeafletUi } from './ui';

/** A `Map` drawn with Leaflet, over OpenStreetMap tiles unless told otherwise; import Leaflet's CSS in your app. */
export const LeafletNamespace = Object.assign(LeafletRoot, {
    /** Draws the map with Leaflet, a pin for each record, and its view; goes inside a `Map` with the Leaflet module. */
    Map: LeafletAdapter,
    /** Draws a pin for each record with a position, with its popup. */
    Markers,
    /** The Leaflet map as plain UI, with no runtime behind it. */
    Ui: LeafletUi,
});

/** The parts of the Leaflet map, attached to the map itself. */
export type ILeafletParts = Omit<typeof LeafletNamespace, keyof typeof LeafletRoot>;

/** A `Map` drawn with Leaflet, with its parts. */
export type ILeafletNamespace = typeof LeafletNamespace;
