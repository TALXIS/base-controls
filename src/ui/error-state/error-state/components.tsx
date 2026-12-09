import { Text } from "@fluentui/react";
import { IErrorStateActionsComponents } from "./actions";
import { IErrorStateIllustrationComponents } from "./illustration";

/** A line of the error state's text. */
export interface IErrorStateTextRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of the error state. */
export interface IErrorStateComponents {
    /** The box the error state fills; its `children` are the body. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The centered column; its `children` are the illustration, the heading, the message and the buttons. */
    onRenderBody: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The heading above the message. */
    onRenderHeading: (props: IErrorStateTextRenderProps) => JSX.Element | null;
    /** What went wrong. */
    onRenderMessage: (props: IErrorStateTextRenderProps) => JSX.Element | null;
    /** Replacements for the illustration's slots. */
    illustration?: Partial<IErrorStateIllustrationComponents>;
    /** Replacements for the buttons' slots. */
    actions?: Partial<IErrorStateActionsComponents>;
}

/** The defaults for {@link IErrorStateComponents}. */
export const ErrorStateComponents: IErrorStateComponents = {
    onRender: props => <div {...props} />,
    onRenderBody: props => <div {...props} />,
    onRenderHeading: props => <Text as="h2" className={props.className}>{props.text}</Text>,
    onRenderMessage: props => <Text as="p" className={props.className} title={props.text}>{props.text}</Text>,
};
