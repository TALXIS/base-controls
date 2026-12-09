import { useMemo } from "react";
import type { ISkeletonShimmerProps } from "./shimmer";
import { SkeletonComponents, ISkeletonComponents } from "./components";
import { getSkeletonStyles } from "./styles";
import { SkeletonShimmer } from "./shimmer";

export interface ISkeletonProps extends ISkeletonShimmerProps {
    components?: Partial<ISkeletonComponents>;
}

const SkeletonRoot = (props: ISkeletonProps) => {
    const { components: componentsProp, ...shimmerProps } = props;
    const components = { ...SkeletonComponents, ...componentsProp };
    const styles = useMemo(() => getSkeletonStyles(), []);

    return components.onRender({ className: styles.root, children: components.onRenderSkeleton(shimmerProps) });
};

/** What stands in for the Gantt while it loads, laid over the chart. */
export const Skeleton = Object.assign(SkeletonRoot, {
    /** A shimmering placeholder shaped like a time scale over rows of bars. */
    Shimmer: SkeletonShimmer,
});
