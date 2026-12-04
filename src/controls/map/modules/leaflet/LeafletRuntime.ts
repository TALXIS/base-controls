import type { Map as LeafletMap } from "leaflet";
import { EventEmitter } from "@talxis/client-libraries";
import type { IEventSubscriber } from "@core";
import type { IMapLibrary } from "../../interfaces";
import type { IMap } from "../../runtime/MapRuntime";
import type { IMapViewRequest, MapViewport } from "../../runtime/viewport/MapViewport";
import type { ILeafletComponents } from "./adapters/leaflet";

export interface ILeafletParameters {
    /** The tile URL template; OpenStreetMap's by default. */
    tileUrl?: string;
    /** The attribution the tiles require; OpenStreetMap's by default. */
    attribution?: string;
    /** Replacements for the map's, its pins' and its popup's slots, read on every render. */
    getComponents?: () => ILeafletComponents;
}

export interface ILeafletEvents {
    /** Fires once Leaflet has drawn the map, with its instance. */
    onInstanceReady: (instance: LeafletMap) => void;
}

/** The map drawn with Leaflet; it is the map's `library` module. */
export interface ILeaflet extends IMapLibrary {
    readonly events: IEventSubscriber<ILeafletEvents>;
    /** `undefined` until Leaflet has drawn the map. */
    getInstance(): LeafletMap | undefined;
    getTiles(): { tileUrl: string; attribution: string };
    getComponents(): ILeafletComponents;
    /** @returns Unsets `instance`. */
    setInstance(instance: LeafletMap): () => void;
}

export interface ILeafletConstructorParameters {
    map: IMap;
    parameters: ILeafletParameters;
}

const OPEN_STREET_MAP_TILES = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
const OPEN_STREET_MAP_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

export class LeafletRuntime implements ILeaflet {
    public readonly events = new EventEmitter<ILeafletEvents>();
    private _viewport: MapViewport;
    private _parameters: ILeafletParameters;
    private _instance?: LeafletMap;
    private _stopListening: () => void;
    private _resolveInstanceReady?: () => void;

    constructor(parameters: ILeafletConstructorParameters) {
        this._viewport = parameters.map.services.get('viewport');
        this._parameters = parameters.parameters;
        this._stopListening = this._viewport.events.addEventListener('onViewRequested', this._onViewRequested);
        parameters.map.lifecycle.waitUntil(new Promise<void>(resolve => this._resolveInstanceReady = resolve));
    }

    public getInstance(): LeafletMap | undefined {
        return this._instance;
    }

    public getComponents(): ILeafletComponents {
        return this._parameters.getComponents?.() ?? {};
    }

    public getTiles(): { tileUrl: string; attribution: string } {
        return {
            tileUrl: this._parameters.tileUrl ?? OPEN_STREET_MAP_TILES,
            attribution: this._parameters.attribution ?? OPEN_STREET_MAP_ATTRIBUTION,
        };
    }

    public setInstance(instance: LeafletMap): () => void {
        this._instance = instance;
        this._viewport.fit();
        this.events.dispatchEvent('onInstanceReady', instance);
        this._resolveInstanceReady?.();
        return () => {
            if (this._instance === instance) {
                this._instance = undefined;
            }
        };
    }

    public destroy(): void {
        this._stopListening();
        this.events.clearEventListeners();
    }

    //an animated zoom ends on a timer that throws once the map is removed
    private _onViewRequested = (request: IMapViewRequest): void => {
        if (!this._instance) {
            return;
        }
        if ('bounds' in request) {
            const { north, south, east, west } = request.bounds;
            this._instance.fitBounds([[south, west], [north, east]], { padding: [request.padding, request.padding], animate: false });
            return;
        }
        this._instance.setView([request.center.latitude, request.center.longitude], request.zoom, { animate: false });
    };
}
