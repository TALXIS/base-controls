import { useMemo } from "react";
import { useAppTheme } from "@theme";
import type { IUiCommandGroup } from "@ui";
import { HeaderMenuComponents, IHeaderMenuComponents } from "./components";
import { getHeaderMenuStyles } from "./styles";
import { MenuPopup } from "./popup";

export interface IHeaderMenuProps {
    /** What the menu offers. Nothing to offer is nothing to draw. */
    groups?: IUiCommandGroup[];
    /** The element the menu is drawn against. */
    anchor?: HTMLElement;
    onDismiss: () => void;
    components?: Partial<IHeaderMenuComponents>;
}

const HeaderMenuRoot = (props: IHeaderMenuProps) => {
    //the menu is drawn on the surface, not in the header
    const theme = useAppTheme();
    const components = { ...HeaderMenuComponents, ...props.components };
    const styles = useMemo(() => getHeaderMenuStyles(theme), [theme]);

    if (!props.groups?.length) {
        return null;
    }
    return components.onRender({ className: styles.menu, groups: props.groups, anchor: props.anchor, onDismiss: props.onDismiss });
};

/** The menu a column header opens, and what keeps it open while the grid scrolls under it. */
export const HeaderMenu = Object.assign(HeaderMenuRoot, {
    Popup: MenuPopup,
});
