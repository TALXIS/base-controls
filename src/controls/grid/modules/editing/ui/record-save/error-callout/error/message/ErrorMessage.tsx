import { Text } from "@fluentui/react";
import type { ICalloutErrorTextRenderProps } from "../components";

/** The message as text. */
export const ErrorMessage = (props: ICalloutErrorTextRenderProps) => <Text className={props.className} variant="medium">{props.text}</Text>;
