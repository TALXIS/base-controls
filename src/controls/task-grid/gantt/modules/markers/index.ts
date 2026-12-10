import type * as MarkersNamespaceModule from './namespace';

export * from './createMarkersModule';
export * from './labels';
export * from './memory';
/** What the markers module draws, as adapters and as plain UI. */
export type IMarkersNamespace = typeof MarkersNamespaceModule;
export type {
    IMarkersUi, MarkerChipDirection, MarkerLineStyle,
} from './ui';
export { useMarker } from './adapters/marker';
export type { IMarkerContext } from './adapters/marker';
export type { IMarker, IMarkers, IMarkersComponents, IMarkersEvents, IMarkersParameters, IMarkersStore, IProjectMarkersParameters, ITodayMarkerParameters } from './Markers';
