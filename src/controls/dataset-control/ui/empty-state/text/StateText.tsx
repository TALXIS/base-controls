import { Text } from "@fluentui/react";
import type { IStateTextRenderProps } from "../components";

/** The message as Fluent text. */
export const StateText = (props: IStateTextRenderProps) => <Text className={props.className}>{props.text}</Text>;
