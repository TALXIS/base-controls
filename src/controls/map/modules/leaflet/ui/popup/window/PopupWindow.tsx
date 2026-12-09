import { Popup } from "react-leaflet";
import type { IPopupRenderProps } from "../components";

/** Leaflet's popup without its close button. */
export const PopupWindow = (props: IPopupRenderProps) => <Popup className={props.className} closeButton={false}>{props.children}</Popup>;
