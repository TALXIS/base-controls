import { Text } from "@fluentui/react";
import type { IOverlayTextRenderProps } from "../components";

/** The message as a Fluent text. */
export const OverlayText = (props: IOverlayTextRenderProps) => <Text variant="mediumPlus" className={props.className}>{props.text}</Text>;
