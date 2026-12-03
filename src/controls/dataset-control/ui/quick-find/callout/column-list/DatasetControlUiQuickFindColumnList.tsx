import { Fragment, useMemo } from "react";
import { IColumn } from "@talxis/client-libraries";
import type { IDatasetControlUiQuickFindLabels } from "../../components";
import { DatasetControlUiQuickFindColumnListComponents, IDatasetControlUiQuickFindColumnListComponents } from "./components";
import { getDatasetControlUiQuickFindColumnListStyles } from "./styles";

export interface IDatasetControlUiQuickFindColumnListProps {
    /** The columns a search matches on. */
    columns: IColumn[];
    labels: IDatasetControlUiQuickFindLabels;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlUiQuickFindColumnListComponents>;
}

/** The sentence and the columns a search matches on. */
export const DatasetControlUiQuickFindColumnList = (props: IDatasetControlUiQuickFindColumnListProps) => {
    const components = { ...DatasetControlUiQuickFindColumnListComponents, ...props.components };
    const styles = useMemo(() => getDatasetControlUiQuickFindColumnListStyles(), []);
    const { labels } = props;
    return components.onRender({
        className: styles.datasetControlQuickFindColumnList,
        children: <>
            {components.onRenderDescription({ className: styles.description, start: labels.columnsHintStart, operator: labels.columnsHintOperator, end: labels.columnsHintEnd })}
            {props.columns.map(column => <Fragment key={column.name}>{components.onRenderColumn({ className: styles.column, text: column.displayName ?? column.name, columnName: column.name })}</Fragment>)}
        </>,
    });
};
