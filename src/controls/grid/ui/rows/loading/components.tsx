import { IUiShimmerRenderProps, Shimmer } from "@ui";

/** What a loading row's placeholder is handed. */
export type IRowUiLoadingRenderProps = IUiShimmerRenderProps;

/** The replaceable pieces of a row that is loading. */
export interface IRowUiLoadingComponents {
    /** What stands in for the row until its records arrive. */
    onRender: (props: IRowUiLoadingRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IRowUiLoadingComponents}. */
export const RowUiLoadingComponents: IRowUiLoadingComponents = {
    onRender: props => <Shimmer className={props.className} isDataLoaded={!props.isLoading}>{props.children}</Shimmer>,
};
