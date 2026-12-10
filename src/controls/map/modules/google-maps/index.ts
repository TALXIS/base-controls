import type * as GoogleMapsNamespaceModule from './namespace';

/** The parts of the Google map, attached to the map itself. */
export type IGoogleMapsParts = Omit<typeof GoogleMapsNamespaceModule, 'Root'>;
/** A `Map` drawn with the Google Maps JavaScript API, with its parts. */
export type IGoogleMapsNamespace = typeof GoogleMapsNamespaceModule;
export type { IGoogleMapsProps } from './GoogleMapsRoot';
export type { IGoogleMaps, IGoogleMapsEvents } from './GoogleMaps';
export type { IGoogleMapsUi } from './ui';
export type { IGoogleMapsComponents } from './adapters/map';
