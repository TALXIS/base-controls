import type * as LeafletNamespaceModule from './namespace';

/** The parts of the Leaflet map, attached to the map itself. */
export type ILeafletParts = Omit<typeof LeafletNamespaceModule, 'Root'>;
/** A `Map` drawn with Leaflet, with its parts. */
export type ILeafletNamespace = typeof LeafletNamespaceModule;
export type { ILeafletProps } from './LeafletRoot';
export type { ILeaflet, ILeafletEvents } from './Leaflet';
export type { ILeafletUi } from './ui';
export type { ILeafletComponents } from './adapters/map';
