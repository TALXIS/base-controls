import type { IGripHandleRenderProps } from "../components";

/** The element the drag starts from. */
export const GripHandle = (props: IGripHandleRenderProps) => <div ref={props.gripRef} className={props.className} />;
