import { Text } from "@fluentui/react";
import type { ICardMessageRenderProps } from "../components";

/** The message as a Fluent text. */
export const CardMessage = (props: ICardMessageRenderProps) => <Text>{props.text}</Text>;
