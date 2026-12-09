import { ErrorAction } from "./action";

/** One of the error state's buttons. */
export interface IErrorStateActionRenderProps {
    action: 'retry' | 'details';
    text: string;
    isPrimary: boolean;
    onExecute: () => void;
}

/** The replaceable pieces of the error state's buttons. */
export interface IErrorActionsComponents {
    /** The row the buttons sit in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** One button; defaults to `ErrorState.Actions.Action`. */
    onRenderAction: (props: IErrorStateActionRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IErrorActionsComponents}. */
export const ErrorActionsComponents: IErrorActionsComponents = {
    onRender: props => <div {...props} />,
    onRenderAction: props => <ErrorAction {...props} />,
};
