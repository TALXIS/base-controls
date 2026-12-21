import { Shimmer } from "@ui/shimmer";
import type { IShimmerRenderProps } from "../components";

/** A Fluent shimmer of the given width, showing its children once loaded. */
export const ShimmerBar = (props: IShimmerRenderProps) => <Shimmer className={props.className} width={props.width} isDataLoaded={!props.isLoading}>{props.children}</Shimmer>;
