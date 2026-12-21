import { useMemo } from "react";
import { useAppTheme } from "@theme";
import { IUiCommandGroup } from "@ui";
import { IViewSwitcherComponents, ViewSwitcherComponents } from "./components";
import { getViewSwitcherStyles } from "./styles";

/** Props for the view switcher, as plain UI. */
export interface IViewSwitcherProps {
    /** The current view's name. */
    text: string;
    /** The views under their group titles, then the commands under no title. */
    groups: IUiCommandGroup[];
    /** The view drawn as the current one. */
    selectedKey?: string;
    /** Called as the menu opens. */
    onMenuOpen?: () => void;
    disabled?: boolean;
    /** Replacements for its slots. */
    components?: Partial<IViewSwitcherComponents>;
}

/** A button named after the current view, opening the list of views. */
export const ViewSwitcher = (props: IViewSwitcherProps) => {
    const components = { ...ViewSwitcherComponents, ...props.components };
    const appTheme = useAppTheme();
    const styles = useMemo(() => getViewSwitcherStyles(appTheme), [appTheme]);

    return components.onRender({
        className: styles.viewSwitcher,
        menuClassName: styles.menu,
        text: props.text,
        title: props.text,
        groups: props.groups,
        selectedKey: props.selectedKey,
        disabled: props.disabled,
        onMenuOpen: props.onMenuOpen,
    });
};
