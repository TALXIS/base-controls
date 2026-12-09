import { RefObject, useMemo } from "react";
import { IRecordSaveUiErrorCalloutComponents, RecordSaveUiErrorCalloutComponents } from "./components";
import { getRecordSaveUiErrorCalloutStyles } from "./styles";
import { RecordSaveUiErrorCalloutHeader } from "./header";
import { RecordSaveUiErrorCalloutError } from "./error";
import { RecordSaveUiErrorCalloutFooter } from "./footer";

/** One reason a record refused to save. */
export interface IRecordSaveUiError {
    /** The display name of the field it is about, if it is about one. */
    fieldName?: string;
    message: string;
}

export interface IRecordSaveUiErrorCalloutProps {
    /** What the callout points at. */
    anchor: RefObject<HTMLElement>;
    title: string;
    dismissText: string;
    errors: IRecordSaveUiError[];
    onDismiss: () => void;
    /** Called by the dismiss button, to clear the failure. */
    onClear: () => void;
    components?: Partial<IRecordSaveUiErrorCalloutComponents>;
}

/** What a row says when the record behind it refused to save, field by field. */
export const RecordSaveUiErrorCallout = (props: IRecordSaveUiErrorCalloutProps) => {
    const styles = useMemo(() => getRecordSaveUiErrorCalloutStyles(), []);
    const components = { ...RecordSaveUiErrorCalloutComponents, ...props.components };

    return components.onRender({
        anchor: props.anchor,
        onDismiss: props.onDismiss,
        className: styles.errorCallout,
        children: <>
            <RecordSaveUiErrorCalloutHeader title={props.title} components={components.header} />
            {components.onRenderErrors({
                className: styles.errors,
                children: props.errors.map((error, index) => <RecordSaveUiErrorCalloutError key={index} fieldName={error.fieldName} message={error.message} components={components.error} />),
            })}
            <RecordSaveUiErrorCalloutFooter dismissText={props.dismissText} onClear={props.onClear} components={components.footer} />
        </>,
    });
};
