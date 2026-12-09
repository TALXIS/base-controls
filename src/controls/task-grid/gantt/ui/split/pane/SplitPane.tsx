import { Panel } from "react-resizable-panels";
import type { ISplitPaneRenderProps } from "../components";

/** A react-resizable-panels panel that can shrink to nothing. */
export const SplitPane = (props: ISplitPaneRenderProps) => <Panel className={props.className} defaultSize={props.defaultSize} minSize={0}>{props.children}</Panel>;
