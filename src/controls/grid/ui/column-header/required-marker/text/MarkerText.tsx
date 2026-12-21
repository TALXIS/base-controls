import { Text } from "@fluentui/react";
import type { IRequiredMarkerRenderProps } from "../components";

/** An asterisk. */
export const MarkerText = (props: IRequiredMarkerRenderProps) => <Text className={props.className}>*</Text>;
