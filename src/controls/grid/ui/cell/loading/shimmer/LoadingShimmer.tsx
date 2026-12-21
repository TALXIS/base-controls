import { Shimmer } from "@ui";
import type { ICellLoadingRenderProps } from "../components";

//the grid gives `.ag-cell-wrapper:has([data-is-loading="true"])` a full height
/** A shimmer over the content while the cell waits. */
export const LoadingShimmer = (props: ICellLoadingRenderProps) => <Shimmer className={props.className} isDataLoaded={!props.isLoading} data-is-loading={`${props.isLoading}`}>{props.children}</Shimmer>;
