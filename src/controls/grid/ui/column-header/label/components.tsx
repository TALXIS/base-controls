import { Text } from "@fluentui/react";

/** What a column's name is handed. */
export interface IColumnHeaderUiLabelRenderProps {
    className: string;
    text?: string;
}

/** The replaceable pieces of what a column is called. */
export interface IColumnHeaderUiLabelComponents {
    onRender: (props: IColumnHeaderUiLabelRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IColumnHeaderUiLabelComponents}. */
export const ColumnHeaderUiLabelComponents: IColumnHeaderUiLabelComponents = {
    onRender: props => <Text className={props.className}>{props.text}</Text>,
};
