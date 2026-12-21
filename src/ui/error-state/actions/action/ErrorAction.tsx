import { DefaultButton, PrimaryButton } from "@fluentui/react";
import type { IErrorStateActionRenderProps } from "../components";

/** A primary or default Fluent button, with a refresh icon for retry. */
export const ErrorAction = (props: IErrorStateActionRenderProps) => {
    const Button = props.isPrimary ? PrimaryButton : DefaultButton;
    return <Button text={props.text} iconProps={props.action === 'retry' ? { iconName: 'Refresh' } : undefined} onClick={props.onExecute} />;
};
