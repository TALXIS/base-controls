import { BoundarySpinner } from "./spinner";
import { BoundaryText } from "./text";

/** The text beside the spinner. */
export interface IBoundaryTextRenderProps {
    text: string;
}

/** The replaceable pieces of the loading boundary. */
export interface ILoadingBoundaryComponents {
    /** Drawn in place of the children while loading; its `children` are the spinner and the text. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `LoadingBoundary.Spinner`. */
    onRenderSpinner: () => JSX.Element | null;
    /** Defaults to `LoadingBoundary.Text`. */
    onRenderText: (props: IBoundaryTextRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ILoadingBoundaryComponents}. */
export const LoadingBoundaryComponents: ILoadingBoundaryComponents = {
    onRender: props => <div {...props} />,
    onRenderSpinner: () => <BoundarySpinner />,
    onRenderText: props => <BoundaryText {...props} />,
};
