import { ColorScheme, Map as GoogleMapsMap } from "@vis.gl/react-google-maps";
import type { IMapPoint } from "../../../interfaces";

/** What the Google map is handed. */
export interface IGoogleMapsUiRenderProps {
    className: string;
    /** Where the view starts. */
    center: IMapPoint;
    zoom: number;
    /** The Map ID from Google Cloud's Map management. */
    mapId: string;
    colorScheme: 'light' | 'dark';
    /** Drawn inside the map, where its hooks work. */
    children?: React.ReactNode;
}

/** The replaceable pieces of the Google map. */
export interface IGoogleMapsUiComponents {
    onRender: (props: IGoogleMapsUiRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IGoogleMapsUiComponents}. */
export const GoogleMapsUiComponents: IGoogleMapsUiComponents = {
    onRender: props => <GoogleMapsMap
        className={props.className}
        defaultCenter={{ lat: props.center.latitude, lng: props.center.longitude }}
        defaultZoom={props.zoom}
        mapId={props.mapId}
        colorScheme={props.colorScheme === 'dark' ? ColorScheme.DARK : ColorScheme.LIGHT}
        disableDefaultUI>
        {props.children}
    </GoogleMapsMap>,
};
