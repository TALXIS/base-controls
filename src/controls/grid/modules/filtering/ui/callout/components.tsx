import { CalloutPopup } from "./popup";
import { IUiCalloutRenderProps } from "@ui";
import type { ICalloutHeaderComponents } from "./header";

/** The replaceable pieces of the callout a column's filter is set in. */
export interface ICalloutComponents {
    /** What everything is drawn in; defaults to `Grid.Filtering.Ui.Callout.Popup`. */
    onRender: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** The title and the close button. */
    header?: Partial<ICalloutHeaderComponents>;
}

/** The defaults for {@link ICalloutComponents}. */
export const CalloutComponents: ICalloutComponents = {
    onRender: props => <CalloutPopup {...props} />,
};
