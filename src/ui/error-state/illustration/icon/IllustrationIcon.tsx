import { Icon } from "@fluentui/react";
import type { IStateIllustrationRenderProps } from "../components";

/** An unplugged plug as a Fluent icon. */
export const IllustrationIcon = (props: IStateIllustrationRenderProps) => <Icon className={props.className} iconName="PlugDisconnected" aria-hidden />;
