import { Text } from "@fluentui/react";
import type { IWarningTextRenderProps } from "../components";

/** The warning as Fluent text. */
export const WarningText = (props: IWarningTextRenderProps) => <Text className={props.className}>{props.text}</Text>;
