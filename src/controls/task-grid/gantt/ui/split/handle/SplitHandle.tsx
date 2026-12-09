import { PanelResizeHandle } from "react-resizable-panels";
import type { ISplitHandleRenderProps } from "../components";

/** A react-resizable-panels resize handle. */
export const SplitHandle = (props: ISplitHandleRenderProps) => <PanelResizeHandle className={props.className} />;
