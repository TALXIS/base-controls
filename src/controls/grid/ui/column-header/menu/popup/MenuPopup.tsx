import { ContextualMenuItemType } from "@fluentui/react";
import { ContextualMenu, toGroupedContextualMenuItems } from "@ui";
import type { IHeaderMenuRenderProps } from "../components";

const preventDismissOnEvent = (e: Event | React.MouseEvent<Element, MouseEvent> | React.KeyboardEvent<Element> | React.FocusEvent<Element, Element>) => {
    if (e.type !== 'scroll') {
        return false;
    }
    const target = e.target as HTMLElement;
    //the grid's viewport scrolls the rows under the header, which stays put
    if (target?.classList?.contains('ag-grid-viewport') || target?.classList?.contains('ag-body-vertical-scroll-viewport')) {
        return true;
    }
    //ios outputs horizontal scroll if focused in callout btn.
    if (/iPad|iPhone|iPod/.test(navigator.userAgent)) {
        return true;
    }
    return false;
};

/** A contextual menu of the groups, each under its title. */
export const MenuPopup = (props: IHeaderMenuRenderProps) => <ContextualMenu
    target={props.anchor}
    //a heading names the entries under it
    items={toGroupedContextualMenuItems(props.groups).map(item => item.itemType === ContextualMenuItemType.Header ? { ...item, onRenderIcon: () => null } : item)}
    calloutProps={{ preventDismissOnEvent, className: props.className }}
    onDismiss={() => props.onDismiss()} />;
