import type { IBarGroupRenderProps } from "../components";

//the unfolded list is a portal, so its clicks reach this element only through React
/** A box that toggles the group when its own content is clicked. */
export const BarGroup = (props: IBarGroupRenderProps) => <div ref={props.rootRef} className={props.className} onClick={event => props.rootRef.current?.contains(event.target as Node) && props.onToggle()}>{props.children}</div>;
