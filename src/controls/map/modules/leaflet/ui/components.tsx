import { MapContainer, TileLayer } from "react-leaflet";
import type { IMapPoint } from "../../../interfaces";

/** What the Leaflet map is handed. */
export interface ILeafletUiRenderProps {
    className: string;
    /** Where the view starts. */
    center: IMapPoint;
    zoom: number;
    /** The tiles and what is drawn inside the map, where its hooks work. */
    children?: React.ReactNode;
}

/** What the tiles are handed. */
export interface ILeafletUiTileLayerRenderProps {
    url: string;
    attribution: string;
}

/** The replaceable pieces of the Leaflet map. */
export interface ILeafletUiComponents {
    onRender: (props: ILeafletUiRenderProps) => JSX.Element | null;
    /** The tiles under the pins. */
    onRenderTileLayer: (props: ILeafletUiTileLayerRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ILeafletUiComponents}. */
export const LeafletUiComponents: ILeafletUiComponents = {
    onRender: props => <MapContainer className={props.className} center={[props.center.latitude, props.center.longitude]} zoom={props.zoom}>{props.children}</MapContainer>,
    onRenderTileLayer: props => <TileLayer url={props.url} attribution={props.attribution} />,
};
