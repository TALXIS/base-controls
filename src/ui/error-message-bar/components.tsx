import { MessageBar, MessageBarType } from "@fluentui/react";
import { CommandBar } from "../command-bar";
import { IUiCommand, toCommandBarItem } from "../slots";
import { TooltipHost } from "../surfaces";

/** The bar. */
export interface IErrorMessageBarRenderProps {
    className: string;
    /** The title. */
    children: React.ReactNode;
    /** Drawn at the bar's end: the commands. */
    actions: React.ReactNode;
}

/** The error, cut to one line and shown whole on hover. */
export interface IErrorMessageBarTitleRenderProps {
    className: string;
    text: string;
}

/** What can be done about the error. */
export interface IErrorMessageBarCommandsRenderProps {
    className: string;
    commands: IUiCommand[];
}

/** The replaceable pieces of the error message bar. */
export interface IErrorMessageBarComponents {
    onRender: (props: IErrorMessageBarRenderProps) => JSX.Element | null;
    onRenderTitle: (props: IErrorMessageBarTitleRenderProps) => JSX.Element | null;
    /** The details and retry commands; an override can add its own. */
    onRenderCommands: (props: IErrorMessageBarCommandsRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IErrorMessageBarComponents}. */
export const ErrorMessageBarComponents: IErrorMessageBarComponents = {
    onRender: props => <MessageBar className={props.className} messageBarType={MessageBarType.error} isMultiline={false} actions={props.actions as JSX.Element}>{props.children}</MessageBar>,
    onRenderTitle: props => <TooltipHost content={props.text}><span className={props.className}>{props.text}</span></TooltipHost>,
    onRenderCommands: props => <CommandBar className={props.className} items={props.commands.map(command => toCommandBarItem(command))} />,
};
