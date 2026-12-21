import { PopupWindow } from "./window";

/** What the popup is handed. */
export interface IPopupRenderProps {
    className: string;
    children?: React.ReactNode;
}

/** The replaceable pieces of the popup. */
export interface IPopupComponents {
    /** Defaults to `Map.Leaflet.Ui.Popup.Window`. */
    onRender: (props: IPopupRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IPopupComponents}. */
export const PopupComponents: IPopupComponents = {
    onRender: props => <PopupWindow {...props} />,
};
