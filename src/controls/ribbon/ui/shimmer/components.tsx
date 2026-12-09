import { IUiShimmerRenderProps } from "@ui/slots";
import { ShimmerBar } from "./bar";

/** What the ribbon's shimmer is handed. */
export interface IShimmerRenderProps extends IUiShimmerRenderProps {
    /** In pixels. */
    width: number;
}

/** The replaceable pieces of the ribbon's shimmer. */
export interface IShimmerComponents {
    /** The placeholder drawn in place of the commands; defaults to `Ribbon.Ui.Shimmer.Bar`. */
    onRender: (props: IShimmerRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IShimmerComponents}. */
export const ShimmerComponents: IShimmerComponents = {
    onRender: props => <ShimmerBar {...props} />,
};
