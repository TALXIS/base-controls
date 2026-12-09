import type { ReactNode } from "react";
import { useLatest } from "@core";
import { IMapComponents, MapRoot } from "../../Map";
import type { IMapModule, IMapProps } from "../../interfaces";
import { GoogleMapsAdapter, IGoogleMapsComponents } from "./adapters/map";
import { createGoogleMapsModule } from "./createGoogleMapsModule";

/** Props for `Map.GoogleMaps`. */
export interface IGoogleMapsProps extends Omit<IMapProps, 'modules' | 'components' | 'children'> {
    /** A Google Maps JavaScript API key. */
    apiKey: string;
    /** The Map ID from Google Cloud's Map management; Google's `DEMO_MAP_ID` when left out. */
    mapId?: string;
    /** Further modules, loaded after Google Maps; read on every mount. */
    modules?: IMapModule[];
    /** Drawn in the map's box under the library's map. */
    children?: ReactNode;
    /** Replacements for the map's slots, its pins' and their popups'. */
    components?: IMapComponents & IGoogleMapsComponents;
}

/** A `Map` drawn with the Google Maps JavaScript API, under a key of yours. */
export const GoogleMapsRoot = (props: IGoogleMapsProps) => {
    const { apiKey, mapId, modules, components, children, ...mapProps } = props;
    const { map, marker, ...mapComponents } = components ?? {};
    const libraryComponents = useLatest({ map, marker });
    const library = createGoogleMapsModule({ apiKey, mapId, getComponents: () => libraryComponents.current });
    //the library is set up as the map mounts, so new library props mount it again
    return <MapRoot key={`${apiKey}|${mapId ?? ''}`} {...mapProps} components={mapComponents} modules={[library, ...modules ?? []]}>
        <GoogleMapsAdapter />
        {children}
    </MapRoot>;
};
