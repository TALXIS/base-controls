import { useLabels } from "@labels";
import { IPageSizeSwitcherComponents } from "../../ui/page-size-switcher";
import { useDataProviderEvents } from "../root";
import { useProvidePart, useRuntime } from "@controls/runtime-host";
import type { IDatasetControl } from "../../runtime";
import { PAGE_SIZE_SWITCHER_LABELS } from "./labels";
import { PageSizeSwitcher } from "./PageSizeSwitcher";
import { DatasetControlUi } from "../../ui";

/** Props for `DatasetControl.PageSizeSwitcher`. */
export interface IPageSizeSwitcherAdapterProps {
    /** The sizes the menu offers; read once, at mount. */
    pageSizes?: number[];
    /** Replacements for the switcher's slots. */
    components?: Partial<IPageSizeSwitcherComponents>;
}

/** Which records the page shows, and how many a page holds. */
export const PageSizeSwitcherAdapter = (props: IPageSizeSwitcherAdapterProps) => {
    const provider = useDataProviderEvents(['onNewDataLoaded', 'onLoading']);
    const pageSizeSwitcher = useProvidePart(useRuntime<IDatasetControl>(), 'pageSizeSwitcher', () => new PageSizeSwitcher({ provider, pageSizes: props.pageSizes }));
    const labels = useLabels(PAGE_SIZE_SWITCHER_LABELS);
    const range = pageSizeSwitcher.getRecordRange();

    const getText = (): string => {
        const text = labels.get('pageSizeSwitcher.recordRange', { start: range.first, end: range.last });
        return range.total === undefined ? text : `${text} ${labels.get('pageSizeSwitcher.recordTotal', { total: range.total })}`;
    };

    return <DatasetControlUi.PageSizeSwitcher
        text={getText()}
        title={labels.get('pageSizeSwitcher.pageSizeTooltip')}
        pageSize={pageSizeSwitcher.getPageSize()}
        pageSizes={pageSizeSwitcher.getPageSizes()}
        disabled={pageSizeSwitcher.isLoading()}
        onPageSizeChange={pageSize => pageSizeSwitcher.setPageSize(pageSize)}
        components={props.components} />;
};
