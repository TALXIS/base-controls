import { Text } from "@fluentui/react";

/** What the required marker is handed. */
export interface IColumnHeaderUiRequiredMarkerRenderProps {
    className: string;
}

/** The replaceable pieces of what says a column asks for a value. */
export interface IColumnHeaderUiRequiredMarkerComponents {
    onRender: (props: IColumnHeaderUiRequiredMarkerRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IColumnHeaderUiRequiredMarkerComponents}. */
export const ColumnHeaderUiRequiredMarkerComponents: IColumnHeaderUiRequiredMarkerComponents = {
    onRender: props => <Text className={props.className}>*</Text>,
};
