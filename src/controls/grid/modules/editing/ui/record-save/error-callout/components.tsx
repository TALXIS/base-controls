import { CalloutPopup } from "./popup";
import { IUiCalloutRenderProps } from "@ui";
import type { ICalloutHeaderComponents } from "./header";
import type { ICalloutErrorComponents } from "./error";
import type { ICalloutFooterComponents } from "./footer";

/** The replaceable pieces of what a row says when its record refused to save. */
export interface IErrorCalloutComponents {
    /** What it is drawn in; defaults to `Grid.Editing.Ui.RecordSave.ErrorCallout.Popup`. */
    onRender: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** What the list of errors is drawn in. */
    onRenderErrors: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    header?: Partial<ICalloutHeaderComponents>;
    /** Each reason the record refused to save. */
    error?: Partial<ICalloutErrorComponents>;
    footer?: Partial<ICalloutFooterComponents>;
}

/** The defaults for {@link IErrorCalloutComponents}. */
export const ErrorCalloutComponents: IErrorCalloutComponents = {
    onRender: props => <CalloutPopup {...props} />,
    onRenderErrors: props => <div {...props} />,
};
