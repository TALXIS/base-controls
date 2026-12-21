import { DismissButton } from "./dismiss-button";

/** What the dismiss button is handed. */
export interface IDismissButtonRenderProps {
    text: string;
    /** Clears the failure. */
    onClear: () => void;
}

/** The replaceable pieces of the error callout's footer. */
export interface ICalloutFooterComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `Grid.Editing.Ui.RecordSave.ErrorCallout.Footer.DismissButton`. */
    onRenderDismissButton: (props: IDismissButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICalloutFooterComponents}. */
export const CalloutFooterComponents: ICalloutFooterComponents = {
    onRender: props => <div {...props} />,
    onRenderDismissButton: props => <DismissButton {...props} />,
};
