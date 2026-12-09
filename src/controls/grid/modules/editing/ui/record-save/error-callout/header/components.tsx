import { Icon, Text } from "@fluentui/react";

/** What the header's icon is handed. */
export interface IRecordSaveUiErrorCalloutHeaderIconRenderProps {
    className: string;
}

/** What the header's title is handed. */
export interface IRecordSaveUiErrorCalloutHeaderTitleRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of the error callout's header. */
export interface IRecordSaveUiErrorCalloutHeaderComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderIcon: (props: IRecordSaveUiErrorCalloutHeaderIconRenderProps) => JSX.Element | null;
    onRenderTitle: (props: IRecordSaveUiErrorCalloutHeaderTitleRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IRecordSaveUiErrorCalloutHeaderComponents}. */
export const RecordSaveUiErrorCalloutHeaderComponents: IRecordSaveUiErrorCalloutHeaderComponents = {
    onRender: props => <div {...props} />,
    onRenderIcon: props => <Icon className={props.className} iconName="StatusErrorFull" />,
    onRenderTitle: props => <Text className={props.className} variant="mediumPlus">{props.text}</Text>,
};
