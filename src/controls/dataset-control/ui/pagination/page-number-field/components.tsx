import { TextField } from "@fluentui/react";

/** Everything the page number field's `onRender` needs to draw it. */
export interface IDatasetControlUiPageNumberFieldRenderProps {
    /** The field's look. */
    className: string;
    /** What the field shows: the current page, or what the user is typing. */
    text: string;
    /** The current page, counted from 1. */
    pageNumber: number;
    /** Names the field for screen readers. */
    ariaLabel: string;
    disabled?: boolean;
    /** Call with every edit of the text. */
    onTextChange: (text: string) => void;
    /** Call when the user confirms, such as on Enter or blur; goes to the typed page. */
    onCommit: () => void;
    /** Call when the user backs out, such as on Escape; restores the current page. */
    onCancel: () => void;
}

/** The replaceable pieces of the page number field. */
export interface IDatasetControlUiPageNumberFieldComponents {
    /** The field. */
    onRender: (props: IDatasetControlUiPageNumberFieldRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IDatasetControlUiPageNumberFieldComponents}. */
export const DatasetControlUiPageNumberFieldComponents: IDatasetControlUiPageNumberFieldComponents = {
    onRender: props => <TextField
        className={props.className}
        value={props.text}
        ariaLabel={props.ariaLabel}
        disabled={props.disabled}
        inputMode="numeric"
        autoComplete="off"
        onChange={(_, value) => props.onTextChange(value ?? '')}
        onKeyDown={event => event.key === 'Enter' ? props.onCommit() : event.key === 'Escape' && props.onCancel()}
        onBlur={props.onCommit} />,
};
