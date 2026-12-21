import type { ITabRenderProps } from "../components";

/** The box the columns are measured against. */
export const TabBox = (props: ITabRenderProps) => <div ref={props.rootRef} className={props.className} style={props.style} data-id={`tab-${props.name}`}>{props.children}</div>;
