import { Icon } from "@fluentui/react";
import type { IProgressIconRenderProps } from "../components";

/** A completed icon before the text. */
export const ProgressIcon = (props: IProgressIconRenderProps) => <Icon className={props.className} iconName="Completed" />;
