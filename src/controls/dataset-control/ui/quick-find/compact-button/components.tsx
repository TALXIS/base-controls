import { IconButton } from "./icon-button";

/** What the quick find's compact button is handed. */
export interface ICompactButtonRenderProps {
    className: string;
    /** The tooltip and accessible name. */
    text: string;
    /** Whether the folded field holds a query. */
    hasValue: boolean;
    disabled?: boolean;
    onExpand: () => void;
}

/** The replaceable pieces of the quick find's compact button. */
export interface ICompactButtonComponents {
    /** The button; defaults to `DatasetControl.Ui.QuickFind.CompactButton.IconButton`. */
    onRender: (props: ICompactButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICompactButtonComponents}. */
export const CompactButtonComponents: ICompactButtonComponents = {
    onRender: props => <IconButton {...props} />,
};
