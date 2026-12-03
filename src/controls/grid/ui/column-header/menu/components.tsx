import { ContextualMenuItemType } from "@fluentui/react";
import { ContextualMenu, IUiCommandGroup, toGroupedContextualMenuItems } from "@ui";

/** What the menu a column header opens is handed. */
export interface IColumnHeaderUiMenuRenderProps {
    /** Put on the menu, which is drawn outside the header. */
    className: string;
    /** One group a section, under the section's title. */
    groups: IUiCommandGroup[];
    /** The element the menu is drawn against. */
    anchor?: HTMLElement;
    onDismiss: () => void;
}

/** The replaceable pieces of the menu a column header opens. */
export interface IColumnHeaderUiMenuComponents {
    onRender: (props: IColumnHeaderUiMenuRenderProps) => JSX.Element | null;
}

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

/** The defaults for {@link IColumnHeaderUiMenuComponents}. */
export const ColumnHeaderUiMenuComponents: IColumnHeaderUiMenuComponents = {
    onRender: props => <ContextualMenu
        target={props.anchor}
        //a heading names the entries under it
        items={toGroupedContextualMenuItems(props.groups).map(item => item.itemType === ContextualMenuItemType.Header ? { ...item, onRenderIcon: () => null } : item)}
        calloutProps={{ preventDismissOnEvent, className: props.className }}
        onDismiss={() => props.onDismiss()} />,
};
