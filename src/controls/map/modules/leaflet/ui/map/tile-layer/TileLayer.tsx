import { TileLayer as LeafletTileLayer } from "react-leaflet";
import type { ITileLayerRenderProps } from "../components";

/** A react-leaflet tile layer. */
export const TileLayer = (props: ITileLayerRenderProps) => <LeafletTileLayer url={props.url} attribution={props.attribution} />;
