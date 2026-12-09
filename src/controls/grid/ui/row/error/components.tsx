import { MessageBar } from "./message-bar";

/** What a failed row is handed. */
export interface IRowErrorRenderProps {
    className: string;
    /** What went wrong. */
    message: string;
}

/** The replaceable pieces of a row that failed. */
export interface IRowErrorComponents {
    /** What says what went wrong; defaults to `Grid.Ui.Row.Error.MessageBar`. */
    onRender: (props: IRowErrorRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IRowErrorComponents}. */
export const RowErrorComponents: IRowErrorComponents = {
    onRender: props => <MessageBar {...props} />,
};
