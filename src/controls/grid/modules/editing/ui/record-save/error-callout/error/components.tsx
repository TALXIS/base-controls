import { Text } from "@fluentui/react";

/** What the field name or the message is handed. */
export interface IRecordSaveUiErrorCalloutErrorTextRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of one reason a record refused to save. */
export interface IRecordSaveUiErrorCalloutErrorComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The display name of the field the error is about, where it is about one. */
    onRenderFieldName: (props: IRecordSaveUiErrorCalloutErrorTextRenderProps) => JSX.Element | null;
    onRenderMessage: (props: IRecordSaveUiErrorCalloutErrorTextRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IRecordSaveUiErrorCalloutErrorComponents}. */
export const RecordSaveUiErrorCalloutErrorComponents: IRecordSaveUiErrorCalloutErrorComponents = {
    onRender: props => <div {...props} />,
    onRenderFieldName: props => <Text className={props.className} variant="medium">{props.text}</Text>,
    onRenderMessage: props => <Text className={props.className} variant="medium">{props.text}</Text>,
};
