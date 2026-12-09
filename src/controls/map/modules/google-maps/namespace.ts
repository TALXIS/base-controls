import { GoogleMapsRoot } from './GoogleMapsRoot';
import { GoogleMapsAdapter } from './adapters/map';
import { Markers } from './adapters/markers';
import { GoogleMapsUi } from './ui';

/** A `Map` drawn with the Google Maps JavaScript API, under a key of yours. */
export const GoogleMapsNamespace = Object.assign(GoogleMapsRoot, {
    /** Draws the map with Google Maps, a pin for each record, and its view; goes inside a `Map` with the Google Maps module. */
    Map: GoogleMapsAdapter,
    /** Draws a pin for each record with a position, with its popup. */
    Markers,
    /** The Google map as plain UI, with no runtime behind it. */
    Ui: GoogleMapsUi,
});

/** The parts of the Google map, attached to the map itself. */
export type IGoogleMapsParts = Omit<typeof GoogleMapsNamespace, keyof typeof GoogleMapsRoot>;

/** A `Map` drawn with the Google Maps JavaScript API, with its parts. */
export type IGoogleMapsNamespace = typeof GoogleMapsNamespace;
