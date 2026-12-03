import { useTheme } from "@theme";
import { useMemo } from "react";

import { IDatasetControlUiPaginationComponents, DatasetControlUiPaginationComponents } from "./components";
import { DatasetControlUiPageNumberField } from "./page-number-field";
import { getDatasetControlUiPaginationStyles } from "./styles";

/** The strings of the pagination, as plain UI. */
export interface IDatasetControlUiPaginationLabels {
    /** The first page button's tooltip. */
    firstPageTooltip: string;
    /** The previous page button's tooltip. */
    previousPageTooltip: string;
    /** The next page button's tooltip. */
    nextPageTooltip: string;
    /** The last page button's tooltip. */
    lastPageTooltip: string;
    /** The text before the page number field. */
    page: string;
    /** The text after the page number field, e.g. "of 52". */
    pageCount?: string;
    /** The page number field's accessible name. */
    pageNumber: string;
}

/** Props for the pagination, as plain UI. */
export interface IDatasetControlUiPaginationProps {
    /** Which side the buttons are drawn against; defaults to `'end'`. */
    align?: 'start' | 'end';
    /** The page drawn as the current one, counted from 1. */
    pageNumber: number;
    /** Disables the page number field. */
    pageNumberDisabled?: boolean;
    /** Enables the first and previous page buttons. */
    canMovePrevious: boolean;
    /** Enables the next page button. */
    canMoveNext: boolean;
    /** Enables the last page button. */
    canMoveLast: boolean;
    /** The pagination's strings. */
    labels: IDatasetControlUiPaginationLabels;
    /** Called by the first page button. */
    onMoveFirst: () => void;
    /** Called by the previous page button. */
    onMovePrevious: () => void;
    /** Called by the next page button. */
    onMoveNext: () => void;
    /** Called by the last page button. */
    onMoveLast: () => void;
    /** Called with the page the user typed into the page number field. */
    onMoveTo: (pageNumber: number) => void;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlUiPaginationComponents>;
}

/** Moves between pages: first, previous, a field for the page number, next and last. */
export const DatasetControlUiPagination = (props: IDatasetControlUiPaginationProps) => {
    const components = { ...DatasetControlUiPaginationComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getDatasetControlUiPaginationStyles(theme, props.align ?? 'end'), [theme, props.align]);
    const { labels } = props;
    return components.onRender({
        className: styles.datasetControlPagination,
        styles: { root: styles.commandBar, primarySet: styles.buttons },
        //the styles hide what does not fit
        onReduceData: () => undefined,
        items: [
            { key: 'firstPage', iconOnly: true, title: labels.firstPageTooltip, className: styles.edgeButton, iconProps: { iconName: 'DoubleChevronLeft' }, disabled: !props.canMovePrevious, onClick: props.onMoveFirst },
            { key: 'previousPage', iconOnly: true, title: labels.previousPageTooltip, iconProps: { iconName: 'Back' }, disabled: !props.canMovePrevious, onClick: props.onMovePrevious },
            {
                key: 'pageNumber',
                text: [labels.page, props.pageNumber, labels.pageCount].filter(part => part !== undefined).join(' '),
                onRender: () => components.onRenderPageNumber({
                    className: styles.pageNumber,
                    children: <>
                        {components.onRenderPageText({ className: styles.pageText, children: labels.page })}
                        <DatasetControlUiPageNumberField pageNumber={props.pageNumber} ariaLabel={labels.pageNumber} disabled={props.pageNumberDisabled} onMoveTo={props.onMoveTo} components={components.pageNumberField} />
                        {labels.pageCount !== undefined && components.onRenderPageCount({ className: styles.pageCount, children: labels.pageCount })}
                    </>,
                }),
            },
            { key: 'nextPage', iconOnly: true, title: labels.nextPageTooltip, iconProps: { iconName: 'Forward' }, disabled: !props.canMoveNext, onClick: props.onMoveNext },
            { key: 'lastPage', iconOnly: true, title: labels.lastPageTooltip, className: styles.edgeButton, iconProps: { iconName: 'DoubleChevronRight' }, disabled: !props.canMoveLast, onClick: props.onMoveLast },
        ],
    });
};
