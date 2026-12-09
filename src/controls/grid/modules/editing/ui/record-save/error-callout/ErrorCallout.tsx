import { RefObject, useMemo } from "react";
import { IErrorCalloutComponents, ErrorCalloutComponents } from "./components";
import { getErrorCalloutStyles } from "./styles";
import { CalloutHeader } from "./header";
import { CalloutError } from "./error";
import { CalloutFooter } from "./footer";
import { CalloutPopup } from "./popup";

/** One reason a record refused to save. */
export interface IRecordSaveError {
    /** The display name of the field it is about, if it is about one. */
    fieldName?: string;
    message: string;
}

export interface IErrorCalloutProps {
    /** What the callout points at. */
    anchor: RefObject<HTMLElement>;
    title: string;
    dismissText: string;
    errors: IRecordSaveError[];
    onDismiss: () => void;
    /** Called by the dismiss button, to clear the failure. */
    onClear: () => void;
    components?: Partial<IErrorCalloutComponents>;
}

const ErrorCalloutRoot = (props: IErrorCalloutProps) => {
    const styles = useMemo(() => getErrorCalloutStyles(), []);
    const components = { ...ErrorCalloutComponents, ...props.components };

    return components.onRender({
        anchor: props.anchor,
        onDismiss: props.onDismiss,
        className: styles.errorCallout,
        children: <>
            <CalloutHeader title={props.title} components={components.header} />
            {components.onRenderErrors({
                className: styles.errors,
                children: props.errors.map((error, index) => <CalloutError key={index} fieldName={error.fieldName} message={error.message} components={components.error} />),
            })}
            <CalloutFooter dismissText={props.dismissText} onClear={props.onClear} components={components.footer} />
        </>,
    });
};

/** What a row says when the record behind it refused to save, field by field. */
export const ErrorCallout = Object.assign(ErrorCalloutRoot, {
    /** The callout pointed at the indicator. */
    Popup: CalloutPopup,
    /** The icon and the title. */
    Header: CalloutHeader,
    /** One reason the record refused to save. */
    Error: CalloutError,
    /** The dismiss button, with the `DismissButton` its slot draws. */
    Footer: CalloutFooter,
});
