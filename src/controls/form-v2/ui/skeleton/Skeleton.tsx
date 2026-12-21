import { SkeletonComponents, ISkeletonComponents } from "./components";
import type { ISkeletonShimmerProps } from "./shimmer";
import { SkeletonShimmer } from "./shimmer";

/** Props for the placeholder shown while the form loads. */
export interface ISkeletonProps extends ISkeletonShimmerProps {
    /** Replacements for its slots. */
    components?: Partial<ISkeletonComponents>;
}

const SkeletonRoot = (props: ISkeletonProps) => {
    const { components: componentsProp, ...shimmerProps } = props;
    const components = { ...SkeletonComponents, ...componentsProp };
    return components.onRender(shimmerProps);
};

/** What stands in for the form while it loads. */
export const Skeleton = Object.assign(SkeletonRoot, {
    Shimmer: SkeletonShimmer,
});
