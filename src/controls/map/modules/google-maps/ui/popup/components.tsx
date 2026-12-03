import { InfoWindow } from "@vis.gl/react-google-maps";

/** What the popup is handed. */
export interface IGoogleMapsUiPopupRenderProps {
    className: string;
    /** The marker it opens over. */
    anchor?: google.maps.marker.AdvancedMarkerElement | null;
    children?: React.ReactNode;
    /** Called when Google closes it, such as on Escape. */
    onClose?: () => void;
}

/** The replaceable pieces of the popup. */
export interface IGoogleMapsUiPopupComponents {
    onRender: (props: IGoogleMapsUiPopupRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IGoogleMapsUiPopupComponents}. */
export const GoogleMapsUiPopupComponents: IGoogleMapsUiPopupComponents = {
    onRender: props => <InfoWindow className={props.className} anchor={props.anchor} headerDisabled onClose={() => props.onClose?.()}>{props.children}</InfoWindow>,
};
