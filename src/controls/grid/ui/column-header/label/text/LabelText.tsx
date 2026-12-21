import { Text } from "@fluentui/react";
import type { IHeaderLabelRenderProps } from "../components";

/** The column's name as text. */
export const LabelText = (props: IHeaderLabelRenderProps) => <Text className={props.className}>{props.text}</Text>;
