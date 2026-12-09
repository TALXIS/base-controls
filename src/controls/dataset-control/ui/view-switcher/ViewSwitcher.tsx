import { useMemo } from "react";
import { useAppTheme } from "@theme";
import { IUiCommandGroup } from "@ui";
import { IDatasetControlUiViewSwitcherComponents, DatasetControlUiViewSwitcherComponents } from "./components";
import { getDatasetControlUiViewSwitcherStyles } from "./styles";

/** Props for the view switcher, as plain UI. */
export interface IDatasetControlUiViewSwitcherProps {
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
    components?: Partial<IDatasetControlUiViewSwitcherComponents>;
}

/** A button named after the current view, opening the list of views. */
export const DatasetControlUiViewSwitcher = (props: IDatasetControlUiViewSwitcherProps) => {
    const components = { ...DatasetControlUiViewSwitcherComponents, ...props.components };
    const appTheme = useAppTheme();
    const styles = useMemo(() => getDatasetControlUiViewSwitcherStyles(appTheme), [appTheme]);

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
