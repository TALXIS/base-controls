import { MessageBar as FluentMessageBar, MessageBarType } from "@fluentui/react";
import type { IRowErrorRenderProps } from "../components";

/** An error message bar. */
export const MessageBar = (props: IRowErrorRenderProps) => <FluentMessageBar className={props.className} messageBarType={MessageBarType.error}>{props.message}</FluentMessageBar>;
