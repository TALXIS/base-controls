import { CloseButton } from "./close-button";
import { HeaderTitle } from "./title";

/** What the title is handed. */
export interface IHeaderTitleRenderProps {
    className: string;
    text: string;
}

/** What the close button is handed. */
export interface ICloseButtonRenderProps {
    className: string;
    onClose: () => void;
}

/** The replaceable pieces of the filter callout's header. */
export interface ICalloutHeaderComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `Grid.Filtering.Ui.Callout.Header.Title`. */
    onRenderTitle: (props: IHeaderTitleRenderProps) => JSX.Element | null;
    /** Defaults to `Grid.Filtering.Ui.Callout.Header.CloseButton`. */
    onRenderCloseButton: (props: ICloseButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICalloutHeaderComponents}. */
export const CalloutHeaderComponents: ICalloutHeaderComponents = {
    onRender: props => <div {...props} />,
    onRenderTitle: props => <HeaderTitle {...props} />,
    onRenderCloseButton: props => <CloseButton {...props} />,
};
