import { useEffect } from "react";
import { useEventEmitter, useRerender } from "@core";
import { useLabels } from "@labels";
import { IPaginationComponents } from "../../ui/pagination";
import { useDataProvider } from "../root";
import { useProvidePart, useRuntime } from "@controls/runtime-host";
import type { IDatasetControl } from "../../runtime";
import { useDatasetControlRegion } from "../region";
import { PAGINATION_LABELS } from "./labels";
import { Pagination, IPaginationEvents } from "./Pagination";
import { DatasetControlUi } from "../../ui";

/** Props for `DatasetControl.Pagination`. */
export interface IPaginationAdapterProps {
    /** Replacements for the pagination's slots. */
    components?: Partial<IPaginationComponents>;
}

/** Moves between the provider's pages. */
export const PaginationAdapter = (props: IPaginationAdapterProps) => {
    const provider = useDataProvider();
    const pagination = useProvidePart(useRuntime<IDatasetControl>(), 'pagination', () => new Pagination({ provider }));
    const labels = useLabels(PAGINATION_LABELS);
    const { rerender } = useRerender();
    const region = useDatasetControlRegion();

    useEventEmitter<IPaginationEvents>(pagination.events, 'onPagingChanged', rerender);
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
