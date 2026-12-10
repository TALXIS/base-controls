import type * as MapNamespace from './namespace';

export * from './interfaces';
export * as Map from './namespace';
/** The parts of the map, attached to the map itself. */
export type IMapParts = Omit<typeof MapNamespace, 'Root'>;
/** Shows the records of the DatasetControl around it as pins, with its parts. */
export type IMapNamespace = typeof MapNamespace;
export type { IMapComponents } from './Map';
export { useMap, useMapModule, useMapRecord, useMapRecords } from './adapters/root';
export * from './runtime/MapRuntime';
export type { IMapUi } from './ui';
export type {
    IGoogleMapsNamespace, IGoogleMapsParts, IGoogleMapsProps, IGoogleMaps, IGoogleMapsEvents, IGoogleMapsComponents, IGoogleMapsUi,
} from './modules/google-maps';
export type {
    ILeafletNamespace, ILeafletParts, ILeafletProps, ILeaflet, ILeafletEvents, ILeafletComponents, ILeafletUi,
} from './modules/leaflet';
export type { Viewport, IMapViewRequest, IViewportEvents } from './runtime/Viewport';
