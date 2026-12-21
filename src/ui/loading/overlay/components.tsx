import { Overlay } from "@fluentui/react";
import { OverlaySpinner } from "./spinner";
import { OverlayText } from "./text";

/** What is being waited on. */
export interface IOverlayTextRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of the loading overlay. */
export interface ILoadingOverlayComponents {
    /** What covers the children; its `children` are the spinner and the message. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `LoadingOverlay.Spinner`. */
    onRenderSpinner: () => JSX.Element | null;
    /** Drawn only when there is a message; defaults to `LoadingOverlay.Text`. */
    onRenderText: (props: IOverlayTextRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ILoadingOverlayComponents}. */
export const LoadingOverlayComponents: ILoadingOverlayComponents = {
    onRender: props => <Overlay {...props} />,
    onRenderSpinner: () => <OverlaySpinner />,
    onRenderText: props => <OverlayText {...props} />,
};
