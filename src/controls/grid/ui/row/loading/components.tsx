import { LoadingShimmer } from "./shimmer";
import { IUiShimmerRenderProps } from "@ui";

/** What a loading row's placeholder is handed. */
export type IRowLoadingRenderProps = IUiShimmerRenderProps;

/** The replaceable pieces of a row that is loading. */
export interface IRowLoadingComponents {
    /** The row's stand-in; defaults to `Grid.Ui.Row.Loading.Shimmer`. */
    onRender: (props: IRowLoadingRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IRowLoadingComponents}. */
export const RowLoadingComponents: IRowLoadingComponents = {
    onRender: props => <LoadingShimmer {...props} />,
};
