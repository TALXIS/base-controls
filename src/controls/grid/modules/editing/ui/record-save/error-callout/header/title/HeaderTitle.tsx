import { Text } from "@fluentui/react";
import type { IHeaderTitleRenderProps } from "../components";

/** The title as text. */
export const HeaderTitle = (props: IHeaderTitleRenderProps) => <Text className={props.className} variant="mediumPlus">{props.text}</Text>;
