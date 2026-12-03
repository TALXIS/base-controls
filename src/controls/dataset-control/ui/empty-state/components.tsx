import { Icon, Text } from "@fluentui/react";

/** What the empty state's icon is handed. */
export interface IDatasetControlUiEmptyStateIconRenderProps {
    className: string;
}

/** What the empty state's message is handed. */
export interface IDatasetControlUiEmptyStateTextRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of the empty state. */
export interface IDatasetControlUiEmptyStateComponents {
    /** What the icon and the message are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** What is drawn above the message. */
    onRenderIcon: (props: IDatasetControlUiEmptyStateIconRenderProps) => JSX.Element | null;
    /** What says there is nothing to show. */
    onRenderText: (props: IDatasetControlUiEmptyStateTextRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IDatasetControlUiEmptyStateComponents}. */
export const DatasetControlUiEmptyStateComponents: IDatasetControlUiEmptyStateComponents = {
    onRender: props => <div {...props} />,
    onRenderIcon: props => <Icon className={props.className} iconName='SearchAndApps' />,
    onRenderText: props => <Text className={props.className}>{props.text}</Text>,
};
