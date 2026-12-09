import { Text } from "@fluentui/react";
import type { ICountTextRenderProps } from "../components";

/** The number of dependencies as text. */
export const CountText = (props: ICountTextRenderProps) => <Text className={props.className}>{props.count}</Text>;
