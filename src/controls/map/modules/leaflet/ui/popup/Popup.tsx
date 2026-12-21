import { css } from "@fluentui/react";
import { ReactNode, useMemo } from 'react';
import { useTheme } from '@theme';
import { IPopupComponents, PopupComponents } from './components';
import { getPopupStyles } from './styles';
import { PopupWindow } from "./window";

export interface IPopupProps {
    /** What the popup shows, such as `Map.Popup`'s parts. */
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IPopupComponents>;
}

const PopupRoot = (props: IPopupProps) => {
    const components = { ...PopupComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getPopupStyles(theme), [theme]);
    //the card's header fills the corner Leaflet's close button sits in
    return components.onRender({ className: css(styles.popup, props.className), children: props.children });
};

/** Leaflet's popup, drawn as a Fluent callout; it goes inside a react-leaflet marker. */
export const Popup = Object.assign(PopupRoot, {
    Window: PopupWindow,
});
