import { LoadingShimmer } from "./shimmer";
import { IUiShimmerRenderProps } from "@ui";

/** What a waiting cell's placeholder is handed. */
export type ICellLoadingRenderProps = IUiShimmerRenderProps;

/** The replaceable pieces of what a cell shows while it waits. */
export interface ICellLoadingComponents {
    /** Defaults to `Grid.Ui.Cell.Loading.Shimmer`. */
    onRender: (props: ICellLoadingRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICellLoadingComponents}. */
export const CellLoadingComponents: ICellLoadingComponents = {
    onRender: props => <LoadingShimmer {...props} />,
};
