import { CommandBar } from "@ui/command-bar";
import { IUiCommand, toCommandBarItem } from "@ui/slots";

/** What the ribbon's command bar is handed. */
export interface IRibbonUiCommandBarRenderProps {
    className: string;
    commands: IUiCommand[];
    /** Which side the commands are drawn against. */
    align: 'start' | 'end';
    /** Put on the icon of a command drawn from an `iconUrl`. */
    imageIconClassName: string;
}

/** The replaceable pieces of the ribbon's command bar. */
export interface IRibbonUiCommandBarComponents {
    onRender: (props: IRibbonUiCommandBarRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IRibbonUiCommandBarComponents}. */
export const RibbonUiCommandBarComponents: IRibbonUiCommandBarComponents = {
    onRender: props => <CommandBar className={props.className} align={props.align} items={props.commands.map(command => toCommandBarItem(command, props.imageIconClassName))} />,
};
