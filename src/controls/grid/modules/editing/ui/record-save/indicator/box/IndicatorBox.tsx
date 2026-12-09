import { css } from "@fluentui/react";
import type { ISaveIndicatorRenderProps } from "../components";

/** The box the error callout points at. */
export const IndicatorBox = (props: ISaveIndicatorRenderProps) => <div ref={props.rootRef} className={css(props.className)}>{props.children}</div>;
