import { Text } from "@fluentui/react";
import type { IListColumnRenderProps } from "../components";

/** The column's display name as Fluent text. */
export const ListColumn = (props: IListColumnRenderProps) => <Text className={props.className}>{props.text}</Text>;
