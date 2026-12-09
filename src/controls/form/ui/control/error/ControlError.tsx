import { MessageBar, MessageBarType } from "@fluentui/react";

/** What a control's validation error is handed. */
export interface IControlErrorRenderProps {
    message: string;
}

/** An error message bar. */
export const ControlError = (props: IControlErrorRenderProps) => <MessageBar messageBarType={MessageBarType.error}>{props.message}</MessageBar>;
