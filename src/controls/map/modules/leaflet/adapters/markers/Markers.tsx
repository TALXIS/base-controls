import { useMemo } from "react";
import { createPortal } from "react-dom";
import { Marker } from "react-leaflet";
import { divIcon } from "leaflet";
import { useMap, useMapRecord } from "../../../../adapters/root/context";
import { IMarkerComponents as IUiMarkerComponents } from "../../../../ui/marker";
import { MAP_UI_MARKER_HEIGHT, MAP_UI_MARKER_WIDTH } from "../../../../ui/marker/styles";
import { Markers as MapMarkers } from "../../../../adapters/markers";
import { IPopupComponents, Popup as MapPopup } from "../../../../adapters/popup";
import { IPopupComponents as IUiPopupComponents } from "../../ui/popup";
import { MapUi } from "../../../../ui";
import { LeafletUi } from "../../ui";

/** The popup a pin opens. */
export interface IMarkerPopupComponents extends IPopupComponents {
    /** Leaflet's popup around the content. */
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
        <LeafletMarker components={props.components?.marker} />
    </MapMarkers>;
};

const LeafletMarker = (props: { components?: IMarkerComponents }) => {
    const point = useMap().getPoint(useMapRecord())!;
    const element = useMemo(() => document.createElement('div'), []);
    //an empty className drops the white square Leaflet draws behind a div icon
    const icon = useMemo(() => divIcon({
        html: element,
        className: '',
        iconSize: [MAP_UI_MARKER_WIDTH, MAP_UI_MARKER_HEIGHT],
        iconAnchor: [MAP_UI_MARKER_WIDTH / 2, MAP_UI_MARKER_HEIGHT],
        popupAnchor: [0, -MAP_UI_MARKER_HEIGHT],
    }), [element]);
    const popup = props.components?.popup;

    return <Marker position={[point.latitude, point.longitude]} icon={icon}>
        <LeafletUi.Popup components={popup?.container}>
            <MapPopup components={popup} />
        </LeafletUi.Popup>
        {createPortal(<MapUi.Marker components={props.components?.pin} />, element)}
    </Marker>;
};
