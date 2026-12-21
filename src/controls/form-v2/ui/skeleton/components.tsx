import { SkeletonShimmer, ISkeletonShimmerProps } from "./shimmer";

/** The replaceable pieces of the skeleton. */
export interface ISkeletonComponents {
    /** The placeholder itself; defaults to `FormV2.Ui.Skeleton.Shimmer`. */
    onRender: (props: ISkeletonShimmerProps) => JSX.Element | null;
}

/** The defaults for {@link ISkeletonComponents}. */
export const SkeletonComponents: ISkeletonComponents = {
    onRender: props => <SkeletonShimmer {...props} />,
};
