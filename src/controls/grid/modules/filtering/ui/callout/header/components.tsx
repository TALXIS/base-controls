import { IconButton, Text } from "@fluentui/react";

/** What the title is handed. */
export interface IFilteringUiCalloutTitleRenderProps {
    className: string;
    text: string;
}

/** What the close button is handed. */
export interface IFilteringUiCalloutCloseButtonRenderProps {
    className: string;
    onClose: () => void;
}

/** The replaceable pieces of the filter callout's header. */
export interface IFilteringUiCalloutHeaderComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderTitle: (props: IFilteringUiCalloutTitleRenderProps) => JSX.Element | null;
    onRenderCloseButton: (props: IFilteringUiCalloutCloseButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IFilteringUiCalloutHeaderComponents}. */
export const FilteringUiCalloutHeaderComponents: IFilteringUiCalloutHeaderComponents = {
    onRender: props => <div {...props} />,
    onRenderTitle: props => <Text className={props.className} variant="mediumPlus">{props.text}</Text>,
    onRenderCloseButton: props => <IconButton className={props.className} iconProps={{ iconName: 'ChromeClose' }} onClick={() => props.onClose()} />,
};
