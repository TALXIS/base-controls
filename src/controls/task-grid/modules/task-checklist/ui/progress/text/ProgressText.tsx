import { Text } from "@fluentui/react";
import type { IProgressTextRenderProps } from "../components";

/** The progress as `done/total`. */
export const ProgressText = (props: IProgressTextRenderProps) => <Text className={props.className}>{`${props.completedCount}/${props.totalCount}`}</Text>;
