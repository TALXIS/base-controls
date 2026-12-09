import { ReactNode, useMemo } from "react";
import { IUiPoint } from "@ui";
import { useAppTheme } from "@theme";
import { ITooltipUiCalloutComponents, TooltipUiCalloutComponents } from "./components";
import { getTooltipUiCalloutStyles } from "./styles";

export interface ITooltipUiCalloutProps {
    target: IUiPoint;
    children?: ReactNode;
    components?: Partial<ITooltipUiCalloutComponents>;
}

/** The callout a tooltip is drawn in, next to a point. */
export const TooltipUiCallout = (props: ITooltipUiCalloutProps) => {
    const components = { ...TooltipUiCalloutComponents, ...props.components };
    const appTheme = useAppTheme();
    const styles = useMemo(() => getTooltipUiCalloutStyles(appTheme), [appTheme]);

    return components.onRender({
        anchor: props.target,
        className: styles.callout,
        children: components.onRenderContainer({ className: styles.container, children: props.children }),
    });
};
