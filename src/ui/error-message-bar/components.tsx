import { IUiCommand } from "../slots";
import { MessageBar } from "./bar";
import { BarTitle } from "./title";
import { BarCommands } from "./commands";

/** The bar. */
export interface IErrorMessageBarRenderProps {
    className: string;
    /** The title. */
    children: React.ReactNode;
    /** Drawn at the bar's end: the commands. */
    actions: React.ReactNode;
}

/** The error, cut to one line and shown whole on hover. */
export interface IBarTitleRenderProps {
    className: string;
    text: string;
}

/** What can be done about the error. */
export interface IBarCommandsRenderProps {
    className: string;
    commands: IUiCommand[];
}

/** The replaceable pieces of the error message bar. */
export interface IErrorMessageBarComponents {
    /** The bar; defaults to `ErrorMessageBar.Bar`. */
    onRender: (props: IErrorMessageBarRenderProps) => JSX.Element | null;
    /** The title; defaults to `ErrorMessageBar.Title`. */
    onRenderTitle: (props: IBarTitleRenderProps) => JSX.Element | null;
    /** The details and retry commands, which an override can add to; defaults to `ErrorMessageBar.Commands`. */
    onRenderCommands: (props: IBarCommandsRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IErrorMessageBarComponents}. */
export const ErrorMessageBarComponents: IErrorMessageBarComponents = {
    onRender: props => <MessageBar {...props} />,
    onRenderTitle: props => <BarTitle {...props} />,
    onRenderCommands: props => <BarCommands {...props} />,
};
