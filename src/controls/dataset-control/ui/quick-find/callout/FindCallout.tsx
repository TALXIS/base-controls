import { useMemo } from "react";
import { IColumn } from "@talxis/client-libraries";
import type { IDatasetControlUiQuickFindLabels } from "../components";
import { IDatasetControlUiQuickFindCalloutComponents, DatasetControlUiQuickFindCalloutComponents } from "./components";
import { DatasetControlUiQuickFindColumnList } from "./column-list";
import { getDatasetControlUiQuickFindCalloutStyles } from "./styles";
import { DatasetControlUiQuickFindLikeWarning } from "./like-warning";

/** Props for the callout that explains how the search matches. */
export interface IDatasetControlUiQuickFindCalloutProps {
    /** The element the callout points at. */
    anchor: React.RefObject<HTMLElement>;
    /** The columns a search matches on. */
    columns: IColumn[];
    /** Whether to show the wildcard warning instead of the columns. */
    isLikeQuery: boolean;
    /** The callout's strings. */
    labels: IDatasetControlUiQuickFindLabels;
    /** Called when the callout closes. */
    onDismiss: () => void;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlUiQuickFindCalloutComponents>;
}

/** Explains how the search matches: a warning for a leading wildcard, otherwise the columns it searches. */
export const DatasetControlUiQuickFindCallout = (props: IDatasetControlUiQuickFindCalloutProps) => {
    const components = { ...DatasetControlUiQuickFindCalloutComponents, ...props.components };
    const styles = useMemo(() => getDatasetControlUiQuickFindCalloutStyles(), []);

    return components.onRender({
        className: styles.datasetControlQuickFindCallout,
        anchor: props.anchor,
        onDismiss: props.onDismiss,
        children: props.isLikeQuery
            ? <DatasetControlUiQuickFindLikeWarning text={props.labels.leadingWildcardWarning} components={components.likeWarning} />
            : <DatasetControlUiQuickFindColumnList columns={props.columns} labels={props.labels} components={components.columnList} />,
    });
};
