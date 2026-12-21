import { Fragment, useMemo } from "react";
import { useAppTheme } from "@theme";
import { ITooltipComponents, ITooltipDay, TooltipComponents } from "./components";
import { getTooltipStyles } from "./styles";
import { TooltipPopup } from "./popup";
import { TooltipDescription } from "./description";

export interface ITooltipProps {
    /** The element the tooltip is drawn under, such as a scale cell. */
    target: HTMLElement;
    /** The days covering the target, each shown by its description. */
    days: ITooltipDay[];
    components?: Partial<ITooltipComponents>;
}

const TooltipRoot = (props: ITooltipProps) => {
    const components = { ...TooltipComponents, ...props.components };
    const appTheme = useAppTheme();
    const styles = useMemo(() => getTooltipStyles(appTheme), [appTheme]);

    return components.onRender({
        anchor: props.target,
        className: styles.callout,
        children: components.onRenderContainer({
            className: styles.container,
            children: props.days.map(day => <Fragment key={day.id}>{components.onRenderDescription({ day })}</Fragment>),
        }),
    });
};

/** The descriptions of the non-working days, one per line. */
export const Tooltip = Object.assign(TooltipRoot, {
    /** A Fluent callout centred below the target, without a beak. */
    Popup: TooltipPopup,
    /** The day's description as text. */
    Description: TooltipDescription,
});
