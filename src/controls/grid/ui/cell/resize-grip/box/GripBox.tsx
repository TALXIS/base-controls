import type { IResizeGripRenderProps } from "../components";

/** The box measured as the drag starts. */
export const GripBox = (props: IResizeGripRenderProps) => <div ref={props.rootRef} className={props.className}>{props.children}</div>;
