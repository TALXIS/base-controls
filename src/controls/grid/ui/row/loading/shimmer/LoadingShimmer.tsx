import { Shimmer } from "@ui";
import type { IRowLoadingRenderProps } from "../components";

/** A shimmer in place of the row. */
export const LoadingShimmer = (props: IRowLoadingRenderProps) => <Shimmer className={props.className} isDataLoaded={!props.isLoading}>{props.children}</Shimmer>;
