import { useEffect } from "react";
import { useMap as useLeafletInstance } from "react-leaflet";
import { useResizeObserver } from "@core";
import { useMapModule } from "../../../../adapters/root/context";
import type { ILeaflet } from "../../Leaflet";
import { ILeafletMapComponents } from "../../ui/map";
import { IMarkersComponents, Markers } from "../markers";
import { LeafletUi } from "../../ui";

//Czechia, shown until the map's viewport moves the view
const DEFAULT_CENTER = { latitude: 49.8175, longitude: 15.4730 };
const DEFAULT_ZOOM = 6;

/** Replacements for the Leaflet map's slots and its pins' slots. */
export interface ILeafletComponents extends Partial<IMarkersComponents> {
    map?: Partial<ILeafletMapComponents>;
}

/** Draws the map with Leaflet, a pin for each record, and its view. */
export const LeafletAdapter = () => {
    const leaflet = useMapModule('library') as ILeaflet;
    const { tileUrl, attribution } = leaflet.getTiles();
    const { map, ...markerComponents } = leaflet.getComponents();

    return <LeafletUi.Map tileUrl={tileUrl} attribution={attribution} defaultCenter={DEFAULT_CENTER} defaultZoom={DEFAULT_ZOOM} components={map}>
        <LeafletInstance leaflet={leaflet} />
        <Markers components={markerComponents} />
    </LeafletUi.Map>;
};

//inside the Leaflet map, where react-leaflet hands out its instance
const LeafletInstance = (props: { leaflet: ILeaflet }) => {
    const instance = useLeafletInstance();
    useEffect(() => props.leaflet.setInstance(instance), [instance]);
    //Leaflet follows the window's size, not its box's
    const observe = useResizeObserver(() => instance.invalidateSize());
    useEffect(() => observe(instance.getContainer()), [instance]);
    return null;
};
