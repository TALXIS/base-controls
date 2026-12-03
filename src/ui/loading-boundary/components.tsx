import { SpinnerSize, Text } from "@fluentui/react";
import { Spinner } from "../spinner";

/** The text beside the spinner. */
export interface ILoadingBoundaryTextRenderProps {
    text: string;
}

/** The replaceable pieces of the loading boundary. */
export interface ILoadingBoundaryComponents {
    /** Drawn in place of the children while loading; its `children` are the spinner and the text. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderSpinner: () => JSX.Element | null;
    onRenderText: (props: ILoadingBoundaryTextRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ILoadingBoundaryComponents}. */
export const LoadingBoundaryComponents: ILoadingBoundaryComponents = {
    onRender: props => <div {...props} />,
    onRenderSpinner: () => <Spinner size={SpinnerSize.small} />,
    onRenderText: props => <Text>{props.text}</Text>,
};
