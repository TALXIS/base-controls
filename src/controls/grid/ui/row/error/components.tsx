import { MessageBar, MessageBarType } from "@fluentui/react";

/** What a failed row is handed. */
export interface IRowUiErrorRenderProps {
    className: string;
    /** What went wrong. */
    message: string;
}

/** The replaceable pieces of a row that failed. */
export interface IRowUiErrorComponents {
    /** What says what went wrong. */
    onRender: (props: IRowUiErrorRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IRowUiErrorComponents}. */
export const RowUiErrorComponents: IRowUiErrorComponents = {
    onRender: props => <MessageBar className={props.className} messageBarType={MessageBarType.error}>{props.message}</MessageBar>,
};
