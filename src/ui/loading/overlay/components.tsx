import { Overlay, SpinnerSize, Text } from "@fluentui/react";
import { Spinner } from "../../spinner";

/** What is being waited on. */
export interface ILoadingOverlayTextRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of the loading overlay. */
export interface ILoadingOverlayComponents {
    /** What covers the children; its `children` are the spinner and the message. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderSpinner: () => JSX.Element | null;
    /** Drawn only when there is a message. */
    onRenderText: (props: ILoadingOverlayTextRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ILoadingOverlayComponents}. */
export const LoadingOverlayComponents: ILoadingOverlayComponents = {
    onRender: props => <Overlay {...props} />,
    onRenderSpinner: () => <Spinner size={SpinnerSize.large} />,
    onRenderText: props => <Text variant="mediumPlus" className={props.className}>{props.text}</Text>,
};
