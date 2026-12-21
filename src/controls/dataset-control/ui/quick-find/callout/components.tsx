import type { IUiCalloutRenderProps } from "@ui";
import type { IColumnListComponents } from "./column-list";
import type { ILikeWarningComponents } from "./like-warning";
import { CalloutPopup } from "./popup";

/** The replaceable pieces of the quick find callout. */
export interface IFindCalloutComponents {
    /** The callout itself; defaults to `DatasetControl.Ui.QuickFind.Callout.Popup`. */
    onRender: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** Shown instead of the columns while the query starts with a wildcard. */
    likeWarning?: Partial<ILikeWarningComponents>;
    /** Replacements for the columns' slots. */
    columnList?: Partial<IColumnListComponents>;
}

/** The defaults for {@link IFindCalloutComponents}. */
export const FindCalloutComponents: IFindCalloutComponents = {
    onRender: props => <CalloutPopup {...props} />,
};
