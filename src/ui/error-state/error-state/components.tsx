import { IErrorActionsComponents } from "../actions";
import { IStateIllustrationComponents } from "../illustration";
import { StateHeading } from "../heading";
import { StateMessage } from "../message";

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
    /** The heading above the message; defaults to `ErrorState.Heading`. */
    onRenderHeading: (props: IErrorStateTextRenderProps) => JSX.Element | null;
    /** What went wrong; defaults to `ErrorState.Message`. */
    onRenderMessage: (props: IErrorStateTextRenderProps) => JSX.Element | null;
    /** Replacements for the illustration's slots. */
    illustration?: Partial<IStateIllustrationComponents>;
    /** Replacements for the buttons' slots. */
    actions?: Partial<IErrorActionsComponents>;
}

/** The defaults for {@link IErrorStateComponents}. */
export const ErrorStateComponents: IErrorStateComponents = {
    onRender: props => <div {...props} />,
    onRenderBody: props => <div {...props} />,
    onRenderHeading: props => <StateHeading {...props} />,
    onRenderMessage: props => <StateMessage {...props} />,
};
