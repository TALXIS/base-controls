import { Icon } from "@fluentui/react";
import type { IValueIconRenderProps } from "../components";

/** The named Fluent icon. */
export const ValueIcon = (props: IValueIconRenderProps) => <Icon className={props.className} iconName={props.iconName} />;
