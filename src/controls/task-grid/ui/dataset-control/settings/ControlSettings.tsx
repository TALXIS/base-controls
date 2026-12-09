import { useMemo } from "react";
import { IUiCommand, useCompact } from "@ui";
import { IControlSettingsComponents, ControlSettingsComponents } from "./components";
import { getControlSettingsStyles } from "./styles";
import { SettingsButton } from "./button";

export interface IControlSettingsProps {
    /** The button's text, only its tooltip while the header is compact. */
    text: string;
    /** The toggles. */
    commands: IUiCommand[];
    disabled?: boolean;
    /** Called as the menu opens. */
    onMenuOpen?: () => void;
    components?: Partial<IControlSettingsComponents>;
}

const ControlSettingsRoot = (props: IControlSettingsProps) => {
    const components = { ...ControlSettingsComponents, ...props.components };
    const styles = useMemo(() => getControlSettingsStyles(), []);
    const isCompact = useCompact();

    return components.onRender({
        className: styles.settingsMenu,
        text: props.text,
        isCompact,
        commands: props.commands,
        disabled: props.disabled,
        onMenuOpen: props.onMenuOpen,
    });
};

/** A button opening a menu of toggles. */
export const ControlSettings = Object.assign(ControlSettingsRoot, {
    Button: SettingsButton,
});
