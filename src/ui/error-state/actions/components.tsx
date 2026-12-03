import { DefaultButton, PrimaryButton } from "@fluentui/react";

/** One of the error state's buttons. */
export interface IErrorStateActionRenderProps {
    action: 'retry' | 'details';
    text: string;
    isPrimary: boolean;
    onExecute: () => void;
}

/** The replaceable pieces of the error state's buttons. */
export interface IErrorStateActionsComponents {
    /** The row the buttons sit in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** One button. */
    onRenderAction: (props: IErrorStateActionRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IErrorStateActionsComponents}. */
export const ErrorStateActionsComponents: IErrorStateActionsComponents = {
    onRender: props => <div {...props} />,
    onRenderAction: props => {
        const Button = props.isPrimary ? PrimaryButton : DefaultButton;
        return <Button text={props.text} iconProps={props.action === 'retry' ? { iconName: 'Refresh' } : undefined} onClick={props.onExecute} />;
    },
};
