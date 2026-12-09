import { Text } from "@fluentui/react";
import type { ICalloutErrorTextRenderProps } from "../components";

/** The field's name as text. */
export const FieldName = (props: ICalloutErrorTextRenderProps) => <Text className={props.className} variant="medium">{props.text}</Text>;
