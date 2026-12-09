import { InfoWindow } from "@vis.gl/react-google-maps";
import type { IPopupRenderProps } from "../components";

/** Google's info window without its header, over the marker. */
export const PopupWindow = (props: IPopupRenderProps) => <InfoWindow className={props.className} anchor={props.anchor} headerDisabled onClose={() => props.onClose?.()}>{props.children}</InfoWindow>;
