import { TextField } from "./text-field";

/** Everything the page number field's `onRender` needs to draw it. */
export interface IPageNumberFieldRenderProps {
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
export interface IPageNumberFieldComponents {
    /** The field; defaults to `DatasetControl.Ui.Pagination.PageNumberField.TextField`. */
    onRender: (props: IPageNumberFieldRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IPageNumberFieldComponents}. */
export const PageNumberFieldComponents: IPageNumberFieldComponents = {
    onRender: props => <TextField {...props} />,
};
