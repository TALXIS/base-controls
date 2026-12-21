import { css } from "@fluentui/react";
import { ReactNode, useMemo } from 'react';
import type { IMapPoint } from '../../../../interfaces';
import { ILeafletMapComponents, LeafletMapComponents } from './components';
import { getLeafletMapStyles } from './styles';
import { MapContainer } from "./container";
import { TileLayer } from "./tile-layer";

/** Props for the Leaflet map, as plain UI. */
export interface ILeafletMapProps {
    tileUrl: string;
    attribution: string;
    /** Where the view starts. */
    defaultCenter: IMapPoint;
    defaultZoom: number;
    /** Drawn inside the Leaflet map, where its hooks work. */
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ILeafletMapComponents>;
}

const LeafletMapRoot = (props: ILeafletMapProps) => {
    const components = { ...LeafletMapComponents, ...props.components };
    const styles = useMemo(() => getLeafletMapStyles(), []);
    return components.onRender({
        className: css(styles.map, props.className),
        center: props.defaultCenter,
        zoom: props.defaultZoom,
        children: <>
            {components.onRenderTileLayer({ url: props.tileUrl, attribution: props.attribution })}
            {props.children}
        </>,
    });
};

/** A Leaflet map over a tile layer; Leaflet's CSS is the app's to import. */
export const LeafletMap = Object.assign(LeafletMapRoot, {
    /** The react-leaflet map container. */
    Container: MapContainer,
    /** The tiles under the pins. */
    TileLayer,
});
