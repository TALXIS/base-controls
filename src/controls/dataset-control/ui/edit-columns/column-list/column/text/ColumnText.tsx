import { Text } from "@fluentui/react";
import type { IColumnTextRenderProps } from "../components";

/** The column's name, whole on hover. */
export const ColumnText = (props: IColumnTextRenderProps) => <Text className={props.className} title={props.text}>{props.text}</Text>;
