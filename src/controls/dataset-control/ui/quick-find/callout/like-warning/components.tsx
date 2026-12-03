import { FontIcon, Text } from "@fluentui/react";

/** What the warning's icon is handed. */
export interface IDatasetControlUiQuickFindLikeWarningIconRenderProps {
    className: string;
}

/** What the warning's text is handed. */
export interface IDatasetControlUiQuickFindLikeWarningTextRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of the wildcard warning. */
export interface IDatasetControlUiQuickFindLikeWarningComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderIcon: (props: IDatasetControlUiQuickFindLikeWarningIconRenderProps) => JSX.Element | null;
    onRenderText: (props: IDatasetControlUiQuickFindLikeWarningTextRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IDatasetControlUiQuickFindLikeWarningComponents}. */
export const DatasetControlUiQuickFindLikeWarningComponents: IDatasetControlUiQuickFindLikeWarningComponents = {
    onRender: props => <div {...props} />,
    onRenderIcon: props => <FontIcon className={props.className} iconName="Warning" />,
    onRenderText: props => <Text className={props.className}>{props.text}</Text>,
};
