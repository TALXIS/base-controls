import { ColorScheme, Map as GoogleMapsMap } from "@vis.gl/react-google-maps";
import type { IGoogleMapRenderProps } from "../components";

/** A vis.gl Google map without its default controls. */
export const MapContainer = (props: IGoogleMapRenderProps) => <GoogleMapsMap
    className={props.className}
    defaultCenter={{ lat: props.center.latitude, lng: props.center.longitude }}
    defaultZoom={props.zoom}
    mapId={props.mapId}
    colorScheme={props.colorScheme === 'dark' ? ColorScheme.DARK : ColorScheme.LIGHT}
    disableDefaultUI>
    {props.children}
</GoogleMapsMap>;
