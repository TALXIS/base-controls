import { css } from "@fluentui/react";
import { ReactNode, useMemo } from 'react';
import { useTheme } from '@theme';
import type { IMapPoint } from '../../../../interfaces';
import { GoogleMapComponents, IGoogleMapComponents } from './components';
import { getGoogleMapStyles } from './styles';
import { MapContainer } from "./container";

/** Props for the Google map, as plain UI; it renders inside an `APIProvider`. */
export interface IGoogleMapProps {
    /** Where the view starts. */
    defaultCenter: IMapPoint;
    defaultZoom: number;
    /** The Map ID from Google Cloud's Map management; Advanced MarkersNamespace need one. */
    mapId: string;
    /** Drawn inside the Google map, where its hooks work. */
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IGoogleMapComponents>;
}

const GoogleMapRoot = (props: IGoogleMapProps) => {
    const components = { ...GoogleMapComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getGoogleMapStyles(), []);
    return components.onRender({
        className: css(styles.map, props.className),
        center: props.defaultCenter,
        zoom: props.defaultZoom,
        mapId: props.mapId,
        colorScheme: theme.isInverted ? 'dark' : 'light',
        children: props.children,
    });
};

/** A Google map without its default controls, dark on a theme with a dark background. */
export const GoogleMap = Object.assign(GoogleMapRoot, {
    Container: MapContainer,
});
