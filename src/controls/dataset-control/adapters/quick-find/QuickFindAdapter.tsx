import { useEventEmitter, useRerender } from "@core";
import { useLabels } from "@labels";
import { IQuickFindComponents } from "../../ui/quick-find";
import { useDataProviderEvents, useDatasetControl } from "../root";
import { QUICK_FIND_LABELS } from "./labels";
import type { IQuickFindEvents } from "./QuickFind";
import { DatasetControlUi } from "../../ui";

/** Props for `DatasetControl.QuickFind`. */
export interface IQuickFindAdapterProps {
    /** Replacements for the quick find's slots. */
    components?: Partial<IQuickFindComponents>;
}

/** Searches the provider for what the user types. */
export const QuickFindAdapter = (props: IQuickFindAdapterProps) => {
    const provider = useDataProviderEvents(['onLoading']);
    const { quickFind } = useDatasetControl();
    const labels = useLabels(QUICK_FIND_LABELS);
    const { rerender } = useRerender();

    useEventEmitter<IQuickFindEvents>(quickFind.events, 'onQueryChanged', rerender);

    return <DatasetControlUi.QuickFind
        value={quickFind.getQuery()}
        placeholder={labels.get('quickFind.searchPlaceholder', { collection: provider.getMetadata()?.DisplayCollectionName ?? labels.get('quickFind.defaultCollectionName') })}
        columns={quickFind.getColumns()}
        isLikeQuery={quickFind.isLikeQuery()}
        disabled={provider.isLoading()}
        labels={{
            leadingWildcardWarning: labels.get('quickFind.leadingWildcardWarning'),
            columnsHintStart: labels.get('quickFind.columnsHintStart'),
            columnsHintOperator: labels.get('quickFind.columnsHintOperator'),
            columnsHintEnd: labels.get('quickFind.columnsHintEnd'),
        }}
        onChange={value => quickFind.setQuery(value)}
        onSearch={() => quickFind.search()}
        onClear={() => quickFind.clear()}
        components={props.components} />;
};
