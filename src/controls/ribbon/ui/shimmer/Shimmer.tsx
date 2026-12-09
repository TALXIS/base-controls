import { useMemo } from "react";
import { css } from "@fluentui/react";
import { ShimmerBar } from "./bar";
import { IShimmerComponents, ShimmerComponents } from "./components";
import { getShimmerStyles } from "./styles";

//as wide as the skeleton's ribbon pill
const SHIMMER_WIDTH = 208;

export interface IShimmerProps {
    /** Which side the shimmer is drawn against; defaults to `'start'`. */
    align?: 'start' | 'end';
    className?: string;
    components?: Partial<IShimmerComponents>;
}

const ShimmerRoot = (props: IShimmerProps) => {
    const components = { ...ShimmerComponents, ...props.components };
    const styles = useMemo(() => getShimmerStyles(props.align ?? 'start'), [props.align]);
    return components.onRender({
        className: css(styles.ribbonShimmer, props.className),
        width: SHIMMER_WIDTH,
        isLoading: true,
    });
};

/** A shimmer the height of the command bar, standing in for the commands. */
export const Shimmer = Object.assign(ShimmerRoot, {
    Bar: ShimmerBar,
});
