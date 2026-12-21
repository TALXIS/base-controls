import { css } from "@fluentui/react";
import { ReactNode, useMemo } from 'react';
import { useTheme } from '@theme';
import { PopupComponents, IPopupComponents } from './components';
import { getPopupStyles, GOOGLE_MAPS_UI_POPUP_CLASS } from './styles';
import { PopupWindow } from "./window";

export interface IPopupProps {
    /** The marker it opens over. */
    anchor?: google.maps.marker.AdvancedMarkerElement | null;
    /** What the popup shows, such as `Map.Popup`'s parts. */
    children?: ReactNode;
    /** Called when Google closes it, such as on Escape. */
    onClose?: () => void;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IPopupComponents>;
}

const PopupRoot = (props: IPopupProps) => {
    const components = { ...PopupComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getPopupStyles(theme), [theme]);
    //the card's header fills the corner Google's close button sits in
    return components.onRender({
        anchor: props.anchor,
        onClose: props.onClose,
        className: css(GOOGLE_MAPS_UI_POPUP_CLASS, styles.popup, props.className),
        children: props.children,
    });
};

/** Google's info window, drawn as a Fluent callout; it goes inside a Google map. */
export const Popup = Object.assign(PopupRoot, {
    Window: PopupWindow,
});
