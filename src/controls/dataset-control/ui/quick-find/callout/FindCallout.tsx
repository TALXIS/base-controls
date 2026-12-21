import { useMemo } from "react";
import { IColumn } from "@talxis/client-libraries";
import type { IQuickFindLabels } from "../components";
import { IFindCalloutComponents, FindCalloutComponents } from "./components";
import { ColumnList } from "./column-list";
import { getFindCalloutStyles } from "./styles";
import { LikeWarning } from "./like-warning";
import { CalloutPopup } from "./popup";

/** Props for the callout that explains how the search matches. */
export interface IFindCalloutProps {
    /** The element the callout points at. */
    anchor: React.RefObject<HTMLElement>;
    /** The columns a search matches on. */
    columns: IColumn[];
    /** Whether to show the wildcard warning instead of the columns. */
    isLikeQuery: boolean;
    /** The callout's strings. */
    labels: IQuickFindLabels;
    /** Called when the callout closes. */
    onDismiss: () => void;
    /** Replacements for its slots. */
    components?: Partial<IFindCalloutComponents>;
}

const FindCalloutRoot = (props: IFindCalloutProps) => {
    const components = { ...FindCalloutComponents, ...props.components };
    const styles = useMemo(() => getFindCalloutStyles(), []);

    return components.onRender({
        className: styles.datasetControlQuickFindCallout,
        anchor: props.anchor,
        onDismiss: props.onDismiss,
        children: props.isLikeQuery
            ? <LikeWarning text={props.labels.leadingWildcardWarning} components={components.likeWarning} />
            : <ColumnList columns={props.columns} labels={props.labels} components={components.columnList} />,
    });
};

/** Explains how the search matches: a warning for a leading wildcard, otherwise the columns it searches. */
export const FindCallout = Object.assign(FindCalloutRoot, {
    /** The Fluent callout. */
    Popup: CalloutPopup,
    /** The sentence and the columns a search matches on. */
    ColumnList,
    /** Shown while the query starts with a wildcard. */
    LikeWarning,
});
