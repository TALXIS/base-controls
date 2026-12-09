import { css, IconButton, SpinnerSize } from "@fluentui/react";
import { Spinner } from "@ui";
import type { IIndicatorStatusRenderProps } from "../components";

/** A spinner while saving, then an icon button that opens the errors. */
export const IndicatorStatus = (props: IIndicatorStatusRenderProps) => props.state === 'saving'
    ? <Spinner className={css(props.className)} size={SpinnerSize.small} />
    : <IconButton className={css(props.className)} iconProps={{ iconName: props.state === 'succeeded' ? 'SkypeCircleCheck' : 'StatusErrorFull' }} onClick={() => props.onToggleErrors()} />;
