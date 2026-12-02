import { DefaultButton, IButtonProps, ITextProps, PrimaryButton, Text } from "@fluentui/react";
import { IErrorStateIllustrationComponents } from "./illustration";

/** The replaceable pieces of the error state. */
export interface IErrorStateComponents {
    /** The box the error state fills; its `children` are the body. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The centered column; its `children` are the illustration, the heading, the message and the buttons. */
    onRenderBody: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Replacements for the illustration's slots. */
    illustration?: Partial<IErrorStateIllustrationComponents>;
    /** Its `children` are the `heading` label. */
    onRenderHeading: (props: ITextProps) => JSX.Element | null;
    /** Its `children` are the error's message. */
    onRenderMessage: (props: ITextProps) => JSX.Element | null;
    /** Drawn when there is a button; its `children` are the buttons. */
    onRenderButtons: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Drawn only when there is an `onRetry`. */
    onRenderRetryButton: (props: IButtonProps) => JSX.Element | null;
    /** Drawn only when there are details and an `onOpenDetails`. */
    onRenderDetailsButton: (props: IButtonProps) => JSX.Element | null;
}

/** The defaults for {@link IErrorStateComponents}. */
export const ErrorStateComponents: IErrorStateComponents = {
    onRender: props => <div {...props} />,
    onRenderBody: props => <div {...props} />,
    onRenderHeading: props => <Text {...props} />,
    onRenderMessage: props => <Text {...props} />,
    onRenderButtons: props => <div {...props} />,
    onRenderRetryButton: props => <PrimaryButton {...props} />,
    onRenderDetailsButton: props => <DefaultButton {...props} />,
};
