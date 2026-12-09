import { MapContainer } from "./container";
import type { IMapPoint } from "../../../../interfaces";

/** What the Google map is handed. */
export interface IGoogleMapRenderProps {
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
export interface IGoogleMapComponents {
    /** Defaults to `Map.GoogleMaps.Ui.Map.Container`. */
    onRender: (props: IGoogleMapRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IGoogleMapComponents}. */
export const GoogleMapComponents: IGoogleMapComponents = {
    onRender: props => <MapContainer {...props} />,
};
