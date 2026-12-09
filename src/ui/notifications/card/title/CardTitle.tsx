import { Text } from "@fluentui/react";
import type { ICardTitleRenderProps } from "../components";

/** The title as a Fluent text, larger when a message follows. */
export const CardTitle = (props: ICardTitleRenderProps) => <Text className={props.className} variant={props.hasMessage ? 'xLarge' : undefined}>{props.text}</Text>;
