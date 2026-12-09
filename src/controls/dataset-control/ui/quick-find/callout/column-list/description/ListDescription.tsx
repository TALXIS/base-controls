import { Text } from "@fluentui/react";
import type { IListDescriptionRenderProps } from "../components";

/** The sentence, its operator in bold. */
export const ListDescription = (props: IListDescriptionRenderProps) => <Text className={props.className}>{props.start} <strong>{props.operator}</strong> {props.end}</Text>;
