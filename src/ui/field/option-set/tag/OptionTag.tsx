import { Text } from "@fluentui/react";
import type { IFieldOptionSetRenderProps } from "../components";

/** The tag as a Fluent text holding the label. */
export const OptionTag = (props: IFieldOptionSetRenderProps) => <Text className={props.className}>{props.children}</Text>;
