import { AdvancedMarker, useAdvancedMarkerRef } from "@vis.gl/react-google-maps";
import { useEventEmitter, useRerender } from "@core";
import { useMap, useMapModule, useMapRecord } from "../../../../adapters/root/context";
import { IMarkerComponents as IUiMarkerComponents } from "../../../../ui/marker";
import { Markers as MapMarkers } from "../../../../adapters/markers";
import { IPopupComponents, Popup as MapPopup } from "../../../../adapters/popup";
import type { IGoogleMapsEvents, IGoogleMaps } from "../../GoogleMaps";
import { IPopupComponents as IUiPopupComponents } from "../../ui/popup";
import { MapUi } from "../../../../ui";
import { GoogleMapsUi } from "../../ui";

/** The popup a pin opens. */
export interface IMarkerPopupComponents extends IPopupComponents {
    /** Google's info window around the content. */
    container?: Partial<IUiPopupComponents>;
}

/** Replacements for a pin's and its popup's slots, by the part they belong to. */
export interface IMarkerComponents {
    /** The Fluent pin, `Map.Ui.Marker`. */
    pin?: Partial<IUiMarkerComponents>;
    popup?: IMarkerPopupComponents;
}

/** Replacements for a pin's slots and its popup's. */
export interface IMarkersComponents {
    marker?: IMarkerComponents;
}

export interface IMarkersProps {
    components?: IMarkersComponents;
}

/** Draws a pin for each record with a position, with its popup. */
export const Markers = (props: IMarkersProps) => {
    return <MapMarkers>
        <GoogleMapsMarker components={props.components?.marker} />
    </MapMarkers>;
};

const GoogleMapsMarker = (props: { components?: IMarkerComponents }) => {
    const record = useMapRecord();
    const point = useMap().getPoint(record)!;
    const googleMaps = useMapModule('library') as IGoogleMaps;
    const [markerRef, marker] = useAdvancedMarkerRef();
    const { rerender } = useRerender();
    useEventEmitter<IGoogleMapsEvents>(googleMaps.events, 'onPopupChanged', rerender);
    const recordId = record.getRecordId();
    const popup = props.components?.popup;

    return <>
        <AdvancedMarker ref={markerRef} position={{ lat: point.latitude, lng: point.longitude }} onClick={() => googleMaps.openPopup(recordId)}>
            <MapUi.Marker components={props.components?.pin} />
        </AdvancedMarker>
        {googleMaps.getOpenRecordId() === recordId && <GoogleMapsUi.Popup anchor={marker} onClose={() => googleMaps.closePopup()} components={popup?.container}>
            <MapPopup components={popup} />
        </GoogleMapsUi.Popup>}
    </>;
};
