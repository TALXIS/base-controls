import { Fragment, useMemo } from "react";
import { IColumn } from "@talxis/client-libraries";
import type { IQuickFindLabels } from "../../components";
import { ColumnListComponents, IColumnListComponents } from "./components";
import { getColumnListStyles } from "./styles";
import { ListDescription } from "./description";
import { ListColumn } from "./column";

export interface IColumnListProps {
    /** The columns a search matches on. */
    columns: IColumn[];
    labels: IQuickFindLabels;
    /** Replacements for its slots. */
    components?: Partial<IColumnListComponents>;
}

const ColumnListRoot = (props: IColumnListProps) => {
    const components = { ...ColumnListComponents, ...props.components };
    const styles = useMemo(() => getColumnListStyles(), []);
    const { labels } = props;
    return components.onRender({
        className: styles.datasetControlQuickFindColumnList,
        children: <>
            {components.onRenderDescription({ className: styles.description, start: labels.columnsHintStart, operator: labels.columnsHintOperator, end: labels.columnsHintEnd })}
            {props.columns.map(column => <Fragment key={column.name}>{components.onRenderColumn({ className: styles.column, text: column.displayName ?? column.name, columnName: column.name })}</Fragment>)}
        </>,
    });
};

/** The sentence and the columns a search matches on. */
export const ColumnList = Object.assign(ColumnListRoot, {
    /** The sentence above the columns. */
    Description: ListDescription,
    /** One column. */
    Column: ListColumn,
});
