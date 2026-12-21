import { Text } from "@fluentui/react";
import type { IErrorStateTextRenderProps } from "../error-state/components";

/** The message as a Fluent paragraph, shown whole on hover. */
export const StateMessage = (props: IErrorStateTextRenderProps) => <Text as="p" className={props.className} title={props.text}>{props.text}</Text>;
