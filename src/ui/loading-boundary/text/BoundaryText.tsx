import { Text } from "@fluentui/react";
import type { IBoundaryTextRenderProps } from "../components";

/** The text as a Fluent text. */
export const BoundaryText = (props: IBoundaryTextRenderProps) => <Text>{props.text}</Text>;
