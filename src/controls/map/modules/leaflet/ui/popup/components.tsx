import { Popup } from "react-leaflet";

/** What the popup is handed. */
export interface ILeafletUiPopupRenderProps {
    className: string;
    children?: React.ReactNode;
}

/** The replaceable pieces of the popup. */
export interface ILeafletUiPopupComponents {
    onRender: (props: ILeafletUiPopupRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ILeafletUiPopupComponents}. */
export const LeafletUiPopupComponents: ILeafletUiPopupComponents = {
    onRender: props => <Popup className={props.className} closeButton={false}>{props.children}</Popup>,
};
