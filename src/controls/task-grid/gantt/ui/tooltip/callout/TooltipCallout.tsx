import { ReactNode, useMemo } from "react";
import { IUiPoint } from "@ui";
import { useAppTheme } from "@theme";
import { ITooltipCalloutComponents, TooltipCalloutComponents } from "./components";
import { getTooltipCalloutStyles } from "./styles";
import { CalloutPopup } from "./popup";

export interface ITooltipCalloutProps {
    target: IUiPoint;
    children?: ReactNode;
    components?: Partial<ITooltipCalloutComponents>;
}

const TooltipCalloutRoot = (props: ITooltipCalloutProps) => {
    const components = { ...TooltipCalloutComponents, ...props.components };
    const appTheme = useAppTheme();
    const styles = useMemo(() => getTooltipCalloutStyles(appTheme), [appTheme]);

    return components.onRender({
        anchor: props.target,
        className: styles.callout,
        children: components.onRenderContainer({ className: styles.container, children: props.children }),
    });
};

/** The callout a tooltip is drawn in, next to a point. */
export const TooltipCallout = Object.assign(TooltipCalloutRoot, {
    /** A Fluent callout below and right of the point, without a beak. */
    Popup: CalloutPopup,
});
