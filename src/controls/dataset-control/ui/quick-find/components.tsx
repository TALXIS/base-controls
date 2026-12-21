import type { IFindCalloutComponents } from "./callout";
import type { ICompactButtonComponents } from "./compact-button";
import { FindBox } from "./box";
import { TextField } from "./text-field";

/** The strings of the quick find's callout. */
export interface IQuickFindLabels {
    /** Shown when the query starts with `*`. */
    leadingWildcardWarning: string;
    /** The start of the sentence above the columns. */
    columnsHintStart: string;
    /** The bold operator between the columns. */
    columnsHintOperator: string;
    /** The end of the sentence above the columns. */
    columnsHintEnd: string;
}

/** What the box around the quick find is handed. */
export interface IQuickFindRenderProps {
    className: string;
    /** The box the callout points at. */
    rootRef?: React.RefObject<HTMLDivElement>;
    children?: React.ReactNode;
    /** Set when focus leaving the box folds the field away. */
    onFocusLeave?: () => void;
}

/** What the search field is handed. */
export interface ITextFieldRenderProps {
    className: string;
    text: string;
    placeholder: string;
    disabled: boolean;
    autoFocus: boolean;
    onTextChange: (text: string) => void;
    onSearch: () => void;
    /** Set while there is a query to clear. */
    onClear?: () => void;
    onClick: () => void;
    onBlur: () => void;
}

/** The replaceable pieces of the quick find. */
export interface IQuickFindComponents {
    /** The box the callout points at; defaults to `DatasetControl.Ui.QuickFind.Box`. */
    onRender: (props: IQuickFindRenderProps) => JSX.Element | null;
    /** The search field; defaults to `DatasetControl.Ui.QuickFind.TextField`. */
    onRenderTextField: (props: ITextFieldRenderProps) => JSX.Element | null;
    /** The search button drawn in place of the field while the quick find is compact. */
    compact?: Partial<ICompactButtonComponents>;
    /** What explains how the search matches, under the field. */
    callout?: Partial<IFindCalloutComponents>;
}

/** The defaults for {@link IQuickFindComponents}. */
export const QuickFindComponents: IQuickFindComponents = {
    onRender: props => <FindBox {...props} />,
    onRenderTextField: props => <TextField {...props} />,
};
