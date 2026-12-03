import { useEffect } from "react";
import { useEventEmitter, useRerender } from "@core";
import { useLabels } from "@labels";
import { DatasetControlUi, IDatasetControlUiPaginationComponents } from "../../ui";
import { useDataProvider } from "@data";
import { useProvidePart, useRuntime } from "@controls/runtime-host";
import type { IDatasetControlInternal } from "../../runtime";
import { useDatasetControlRegion } from "../region";
import { PAGINATION_LABELS } from "./labels";
import { DatasetControlPagination, IDatasetControlPaginationEvents } from "../../runtime/parts/pagination/DatasetControlPagination";

/** Props for `DatasetControl.Pagination`. */
export interface IPaginationProps {
    /** Replacements for the pagination's slots. */
    components?: Partial<IDatasetControlUiPaginationComponents>;
}

/** Moves between the provider's pages. */
export const Pagination = (props: IPaginationProps) => {
    const provider = useDataProvider();
    const pagination = useProvidePart(useRuntime<IDatasetControlInternal>(), 'pagination', () => new DatasetControlPagination({ provider }));
    const labels = useLabels(PAGINATION_LABELS);
    const { rerender } = useRerender();
    const region = useDatasetControlRegion();

    useEventEmitter<IDatasetControlPaginationEvents>(pagination.events, 'onPagingChanged', rerender);
    useEffect(() => () => pagination.destroy(), []);

    const pageCount = pagination.getPageCount();

    return <DatasetControlUi.Pagination
        align={region === 'start' ? 'start' : 'end'}
        pageNumber={pagination.getPageNumber()}
        pageNumberDisabled={pagination.isLoading()}
        canMovePrevious={pagination.canMovePrevious()}
        canMoveNext={pagination.canMoveNext()}
        canMoveLast={pagination.canMoveLast()}
        labels={{
            firstPageTooltip: labels.get('pagination.firstPageTooltip'),
            previousPageTooltip: labels.get('pagination.previousPageTooltip'),
            nextPageTooltip: labels.get('pagination.nextPageTooltip'),
            lastPageTooltip: labels.get('pagination.lastPageTooltip'),
            page: labels.get('pagination.page'),
            pageCount: pageCount === undefined ? undefined : labels.get('pagination.pageCount', { count: `${pageCount}${pagination.isPageCountLimited() ? '+' : ''}` }),
            pageNumber: labels.get('pagination.pageNumber'),
        }}
        onMoveFirst={() => pagination.moveFirst()}
        onMovePrevious={() => pagination.movePrevious()}
        onMoveNext={() => pagination.moveNext()}
        onMoveLast={() => pagination.moveLast()}
        onMoveTo={pageNumber => pagination.moveTo(pageNumber)}
        components={props.components} />;
};
