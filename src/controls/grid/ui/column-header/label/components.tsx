import { LabelText } from "./text";

/** What a column's name is handed. */
export interface IHeaderLabelRenderProps {
    className: string;
    text?: string;
}

/** The replaceable pieces of what a column is called. */
export interface IHeaderLabelComponents {
    /** Defaults to `Grid.Ui.ColumnHeader.Label.Text`. */
    onRender: (props: IHeaderLabelRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IHeaderLabelComponents}. */
export const HeaderLabelComponents: IHeaderLabelComponents = {
    onRender: props => <LabelText {...props} />,
};
