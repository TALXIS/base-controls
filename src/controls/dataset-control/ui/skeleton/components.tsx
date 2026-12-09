import { SkeletonShimmer } from "./shimmer";
import type { ISkeletonShimmerProps } from "./shimmer";

/** The replaceable pieces of the skeleton. */
export interface ISkeletonComponents {
    /** The placeholder itself; defaults to `DatasetControl.Ui.Skeleton.Shimmer`. */
    onRender: (props: ISkeletonShimmerProps) => JSX.Element | null;
}

/** The defaults for {@link ISkeletonComponents}. */
export const SkeletonComponents: ISkeletonComponents = {
    onRender: props => <SkeletonShimmer {...props} />,
};
