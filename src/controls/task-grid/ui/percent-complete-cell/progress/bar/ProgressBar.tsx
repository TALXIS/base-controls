import { ProgressIndicator } from "@fluentui/react";
import type { ICellProgressRenderProps } from "../components";

/** A Fluent progress bar with the percent as its description. */
export const ProgressBar = (props: ICellProgressRenderProps) => <ProgressIndicator className={props.className} barHeight={5} percentComplete={props.percent / 100} description={`${props.percent}%`} />;
