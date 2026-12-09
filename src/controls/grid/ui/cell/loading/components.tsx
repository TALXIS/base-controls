import { Shimmer, IUiShimmerRenderProps } from "@ui";

/** What a waiting cell's placeholder is handed. */
export type ICellUiLoadingRenderProps = IUiShimmerRenderProps;

/** The replaceable pieces of what a cell shows while it waits. */
export interface ICellUiLoadingComponents {
    onRender: (props: ICellUiLoadingRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICellUiLoadingComponents}. */
export const CellUiLoadingComponents: ICellUiLoadingComponents = {
    //the grid gives `.ag-cell-wrapper:has([data-is-loading="true"])` a full height
    onRender: props => <Shimmer className={props.className} isDataLoaded={!props.isLoading} data-is-loading={`${props.isLoading}`}>{props.children}</Shimmer>,
};
