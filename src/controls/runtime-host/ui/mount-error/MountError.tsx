import { ErrorState } from "@ui/error-state";
import type { IRuntimeMountErrorRenderProps } from "../../RuntimeHost";

/** The failure as an `ErrorState`. */
export const MountError = (props: IRuntimeMountErrorRenderProps) => <ErrorState.Root title={props.title} details={props.details} onRetry={props.onRetry} onOpenDetails={props.onOpenDetails && (() => props.onOpenDetails!())} />;
