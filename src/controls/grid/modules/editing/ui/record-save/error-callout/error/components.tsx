import { ErrorMessage } from "./message";
import { FieldName } from "./field-name";

/** What the field name or the message is handed. */
export interface ICalloutErrorTextRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of one reason a record refused to save. */
export interface ICalloutErrorComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `Grid.Editing.Ui.RecordSave.ErrorCallout.Error.FieldName`. */
    onRenderFieldName: (props: ICalloutErrorTextRenderProps) => JSX.Element | null;
    /** Defaults to `Grid.Editing.Ui.RecordSave.ErrorCallout.Error.Message`. */
    onRenderMessage: (props: ICalloutErrorTextRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICalloutErrorComponents}. */
export const CalloutErrorComponents: ICalloutErrorComponents = {
    onRender: props => <div {...props} />,
    onRenderFieldName: props => <FieldName {...props} />,
    onRenderMessage: props => <ErrorMessage {...props} />,
};
