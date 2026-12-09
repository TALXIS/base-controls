import { SkeletonShimmer, ISkeletonShimmerProps } from "./shimmer";

/** The replaceable pieces of the Gantt's skeleton. */
export interface ISkeletonComponents {
    /** Holds the placeholder, laid over the chart. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The placeholder itself; defaults to `TaskGantt.Ui.Skeleton.Shimmer`. */
    onRenderSkeleton: (props: ISkeletonShimmerProps) => JSX.Element | null;
}

/** The defaults for {@link ISkeletonComponents}. */
export const SkeletonComponents: ISkeletonComponents = {
    onRender: props => <div {...props} />,
    onRenderSkeleton: props => <SkeletonShimmer {...props} />,
};
