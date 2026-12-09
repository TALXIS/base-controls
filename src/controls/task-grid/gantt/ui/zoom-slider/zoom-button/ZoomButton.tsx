import { IconButton } from "@fluentui/react";
import type { IZoomButtonRenderProps } from "../components";

/** A plus or minus icon button that zooms a step, or repeatedly while held. */
export const ZoomButton = (props: IZoomButtonRenderProps) => <IconButton
    className={props.className}
    iconProps={{ iconName: props.direction === 'in' ? 'Add' : 'Remove' }}
    ariaLabel={props.title}
    title={props.title}
    disabled={props.disabled}
    onClick={() => props.onStep()}
    onMouseDown={() => props.onHoldStart()}
    onMouseUp={() => props.onHoldEnd()}
    onMouseLeave={() => props.onHoldEnd()} />;
