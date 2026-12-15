import { useLatest, useProvideService } from "@core";
import { useLabels } from "@labels";
import { IPageSizeSwitcherComponents } from "../../ui/page-size-switcher";
import { useDataProviderEvents, useDatasetControl } from "../root";
import { PAGE_SIZE_SWITCHER_LABELS } from "./labels";
import { DatasetControlUi } from "../../ui";

/** Props for `DatasetControl.PageSizeSwitcher`. */
export interface IPageSizeSwitcherAdapterProps {
    /** The sizes the menu offers. */
    pageSizes?: number[];
    /** `false` shows the range as plain text, with no sizes to pick; defaults to `true`. */
    enablePageSizeChange?: boolean;
    /** Whether the total follows the range; defaults to `true`. */
    enableRecordCount?: boolean;
    /** Replacements for the switcher's slots. */
    components?: IPageSizeSwitcherComponents;
}

/** Which records the page shows, and how many a page holds. */
export const PageSizeSwitcherAdapter = (props: IPageSizeSwitcherAdapterProps) => {
    useDataProviderEvents(['onNewDataLoaded', 'onLoading']);
    const { pageSizeSwitcher } = useDatasetControl();
    const propsRef = useLatest(props);
    useProvideService(pageSizeSwitcher.services, 'parameters', () => ({ pageSizes: propsRef.current.pageSizes }));
    const labels = useLabels(PAGE_SIZE_SWITCHER_LABELS);
    const range = pageSizeSwitcher.getRecordRange();

    const getText = (): string => {
        const text = labels.get('pageSizeSwitcher.recordRange', { start: range.first, end: range.last });
        return props.enableRecordCount === false || range.total === undefined ? text : `${text} ${labels.get('pageSizeSwitcher.recordTotal', { total: range.total })}`;
    };

    return <DatasetControlUi.PageSizeSwitcher
        text={getText()}
        title={labels.get('pageSizeSwitcher.pageSizeTooltip')}
        pageSize={pageSizeSwitcher.getPageSize()}
        pageSizes={pageSizeSwitcher.getPageSizes()}
        canChangePageSize={props.enablePageSizeChange ?? true}
        disabled={pageSizeSwitcher.isLoading()}
        onPageSizeChange={pageSize => pageSizeSwitcher.setPageSize(pageSize)}
        components={props.components} />;
};
