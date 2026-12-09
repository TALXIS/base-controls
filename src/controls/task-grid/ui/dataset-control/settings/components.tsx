import type { IUiCommand } from "@ui";
import { SettingsButton } from "./button";

/** What the settings menu is handed. */
export interface IControlSettingsRenderProps {
    className: string;
    text: string;
    /** Whether only the icon is drawn, with the text as a tooltip. */
    isCompact: boolean;
    /** The toggles, each `checked` while it is on. */
    commands: IUiCommand[];
    disabled?: boolean;
    onMenuOpen?: () => void;
}

/** The replaceable pieces of the settings menu. */
export interface IControlSettingsComponents {
    /** Defaults to `TaskGrid.Ui.DatasetControl.Settings.Button`. */
    onRender: (props: IControlSettingsRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IControlSettingsComponents}. */
export const ControlSettingsComponents: IControlSettingsComponents = {
    onRender: props => <SettingsButton {...props} />,
};
