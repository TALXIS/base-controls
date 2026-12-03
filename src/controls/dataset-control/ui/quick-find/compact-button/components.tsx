import { IconButton } from "@fluentui/react";

/** What the quick find's compact button is handed. */
export interface IDatasetControlUiQuickFindCompactButtonRenderProps {
    className: string;
    /** The tooltip and accessible name. */
    text: string;
    /** Whether the folded field holds a query. */
    hasValue: boolean;
    disabled?: boolean;
    onExpand: () => void;
}

/** The replaceable pieces of the quick find's compact button. */
export interface IDatasetControlUiQuickFindCompactButtonComponents {
    onRender: (props: IDatasetControlUiQuickFindCompactButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IDatasetControlUiQuickFindCompactButtonComponents}. */
export const DatasetControlUiQuickFindCompactButtonComponents: IDatasetControlUiQuickFindCompactButtonComponents = {
    onRender: props => <IconButton className={props.className} iconProps={{ iconName: 'Search' }} title={props.text} ariaLabel={props.text} disabled={props.disabled} onClick={() => props.onExpand()} />,
};
