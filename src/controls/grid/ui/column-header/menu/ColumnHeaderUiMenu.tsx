import { useMemo } from "react";
import { useAppTheme } from "@theme";
import type { IUiCommandGroup } from "@ui";
import { ColumnHeaderUiMenuComponents, IColumnHeaderUiMenuComponents } from "./components";
import { getColumnHeaderUiMenuStyles } from "./styles";

export interface IColumnHeaderUiMenuProps {
    /** What the menu offers. Nothing to offer is nothing to draw. */
    groups?: IUiCommandGroup[];
    /** The element the menu is drawn against. */
    anchor?: HTMLElement;
    onDismiss: () => void;
    components?: Partial<IColumnHeaderUiMenuComponents>;
}

/** The menu a column header opens, and what keeps it open while the grid scrolls under it. */
export const ColumnHeaderUiMenu = (props: IColumnHeaderUiMenuProps) => {
    //the menu is drawn on the surface, not in the header
    const theme = useAppTheme();
    const components = { ...ColumnHeaderUiMenuComponents, ...props.components };
    const styles = useMemo(() => getColumnHeaderUiMenuStyles(theme), [theme]);

    if (!props.groups?.length) {
        return null;
    }
    return components.onRender({ className: styles.menu, groups: props.groups, anchor: props.anchor, onDismiss: props.onDismiss });
};
