import { PopupWindow } from "./window";

/** What the popup is handed. */
export interface IPopupRenderProps {
    className: string;
    /** The marker it opens over. */
    anchor?: google.maps.marker.AdvancedMarkerElement | null;
    children?: React.ReactNode;
    /** Called when Google closes it, such as on Escape. */
    onClose?: () => void;
}

/** The replaceable pieces of the popup. */
export interface IPopupComponents {
    /** Defaults to `Map.GoogleMaps.Ui.Popup.Window`. */
    onRender: (props: IPopupRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IPopupComponents}. */
export const PopupComponents: IPopupComponents = {
    onRender: props => <PopupWindow {...props} />,
};
