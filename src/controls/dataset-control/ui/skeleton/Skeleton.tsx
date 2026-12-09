import { ISkeletonComponents, SkeletonComponents } from "./components";
import { ISkeletonShimmerProps } from "./shimmer";
import { SkeletonShimmer } from "./shimmer";

/** Props for the placeholder shown while the control loads. */
export interface ISkeletonProps extends ISkeletonShimmerProps {
    /** Replacements for its slots. */
    components?: Partial<ISkeletonComponents>;
}

const SkeletonRoot = (props: ISkeletonProps) => {
    const { components: componentsProp, ...shimmerProps } = props;
    const components = { ...SkeletonComponents, ...componentsProp };
    return components.onRender(shimmerProps);
};

/** What stands in for the control while it loads. */
export const Skeleton = Object.assign(SkeletonRoot, {
    Shimmer: SkeletonShimmer,
});
