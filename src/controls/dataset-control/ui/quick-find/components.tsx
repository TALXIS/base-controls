import { TextField } from "@legacy";
import { IDatasetControlUiQuickFindCalloutComponents } from "./callout";
import { IDatasetControlUiQuickFindCompactButtonComponents } from "./compact-button";

/** The strings of the quick find's callout. */
export interface IDatasetControlUiQuickFindLabels {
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
export interface IDatasetControlUiQuickFindRenderProps {
    className: string;
    /** The box the callout points at. */
    rootRef?: React.RefObject<HTMLDivElement>;
    children?: React.ReactNode;
    /** Set when focus leaving the box folds the field away. */
    onFocusLeave?: () => void;
}

/** What the search field is handed. */
export interface IDatasetControlUiQuickFindTextFieldRenderProps {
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
export interface IDatasetControlUiQuickFindComponents {
    /** The box around the field, which the callout points at. */
    onRender: (props: IDatasetControlUiQuickFindRenderProps) => JSX.Element | null;
    /** The search field. */
    onRenderTextField: (props: IDatasetControlUiQuickFindTextFieldRenderProps) => JSX.Element | null;
    /** The search button drawn in place of the field while the quick find is compact. */
    compact?: Partial<IDatasetControlUiQuickFindCompactButtonComponents>;
    /** What explains how the search matches, under the field. */
    callout?: Partial<IDatasetControlUiQuickFindCalloutComponents>;
}

/** The defaults for {@link IDatasetControlUiQuickFindComponents}. */
export const DatasetControlUiQuickFindComponents: IDatasetControlUiQuickFindComponents = {
    onRender: props => <div
        ref={props.rootRef}
        className={props.className}
        onBlur={event => props.onFocusLeave && !event.currentTarget.contains(event.relatedTarget as Node | null) && props.onFocusLeave()}>
        {props.children}
    </div>,
    onRenderTextField: props => <TextField
        className={props.className}
        value={props.text}
        placeholder={props.placeholder}
        disabled={props.disabled}
        autoFocus={props.autoFocus}
        onClick={() => props.onClick()}
        onBlur={() => props.onBlur()}
        onChange={(_, value) => props.onTextChange(value ?? '')}
        onKeyUp={event => event.key === 'Enter' && props.onSearch()}
        deleteButtonProps={props.onClear ? { key: 'clear', iconProps: { iconName: 'Cancel' }, onClick: () => props.onClear!() } : undefined}
        suffixItems={[{ key: 'search', iconProps: { iconName: 'Search' }, onClick: () => props.onSearch() }]} />,
};
