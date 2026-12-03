import { Callout, IUiCalloutRenderProps, toCalloutTarget } from "@ui";
import type { IDatasetControlUiQuickFindColumnListComponents } from "./column-list";
import type { IDatasetControlUiQuickFindLikeWarningComponents } from "./like-warning";

/** The replaceable pieces of the quick find callout. */
export interface IDatasetControlUiQuickFindCalloutComponents {
    /** The callout itself. */
    onRender: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** Shown instead of the columns while the query starts with a wildcard. */
    likeWarning?: Partial<IDatasetControlUiQuickFindLikeWarningComponents>;
    /** Replacements for the columns' slots. */
    columnList?: Partial<IDatasetControlUiQuickFindColumnListComponents>;
}

/** The defaults for {@link IDatasetControlUiQuickFindCalloutComponents}. */
export const DatasetControlUiQuickFindCalloutComponents: IDatasetControlUiQuickFindCalloutComponents = {
    onRender: props => <Callout target={toCalloutTarget(props.anchor)} className={props.className} onDismiss={() => props.onDismiss?.()}>{props.children}</Callout>,
};
