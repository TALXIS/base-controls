import { Text } from "@fluentui/react";
import type { IErrorStateTextRenderProps } from "../error-state/components";

/** The heading as a Fluent `h2` text. */
export const StateHeading = (props: IErrorStateTextRenderProps) => <Text as="h2" className={props.className}>{props.text}</Text>;
