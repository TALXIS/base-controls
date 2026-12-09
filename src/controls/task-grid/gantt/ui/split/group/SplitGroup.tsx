import { PanelGroup } from "react-resizable-panels";
import type { ISplitRenderProps } from "../components";

/** A horizontal react-resizable-panels group reporting the Gantt's share. */
export const SplitGroup = (props: ISplitRenderProps) => <PanelGroup direction="horizontal" className={props.className} onLayout={sizes => props.onResize(sizes[1])}>{props.children}</PanelGroup>;
