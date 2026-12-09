import { IUiCommand } from "@ui/slots";
import { BarCommands } from "./commands";

/** What the ribbon's command bar is handed. */
export interface ICommandBarRenderProps {
    className: string;
    commands: IUiCommand[];
    /** Which side the commands are drawn against. */
    align: 'start' | 'end';
    /** Put on the icon of a command drawn from an `iconUrl`. */
    imageIconClassName: string;
}

/** The replaceable pieces of the ribbon's command bar. */
export interface ICommandBarComponents {
    /** The commands; defaults to `Ribbon.Ui.CommandBar.Commands`. */
    onRender: (props: ICommandBarRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICommandBarComponents}. */
export const CommandBarComponents: ICommandBarComponents = {
    onRender: props => <BarCommands {...props} />,
};
