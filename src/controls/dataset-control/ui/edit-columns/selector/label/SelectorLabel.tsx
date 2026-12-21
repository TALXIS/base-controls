import { Label } from "@fluentui/react";
import type { ISelectorLabelRenderProps } from "../components";

/** A Fluent label. */
export const SelectorLabel = (props: ISelectorLabelRenderProps) => <Label className={props.className}>{props.text}</Label>;
