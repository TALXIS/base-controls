import { Shimmer } from "@ui/shimmer";
import { IUiShimmerRenderProps } from "@ui/slots";

/** What the ribbon's shimmer is handed. */
export interface IRibbonUiShimmerRenderProps extends IUiShimmerRenderProps {
    /** In pixels. */
    width: number;
}

/** The replaceable pieces of the ribbon's shimmer. */
export interface IRibbonUiShimmerComponents {
    /** The placeholder drawn in place of the commands. */
    onRender: (props: IRibbonUiShimmerRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IRibbonUiShimmerComponents}. */
export const RibbonUiShimmerComponents: IRibbonUiShimmerComponents = {
    onRender: props => <Shimmer className={props.className} width={props.width} isDataLoaded={!props.isLoading}>{props.children}</Shimmer>,
};
