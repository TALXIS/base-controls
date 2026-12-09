import { MessageBar as FluentMessageBar, MessageBarType } from "@fluentui/react";
import type { IErrorMessageBarRenderProps } from "../components";

/** A Fluent error message bar on one line, with the actions at its end. */
export const MessageBar = (props: IErrorMessageBarRenderProps) => <FluentMessageBar className={props.className} messageBarType={MessageBarType.error} isMultiline={false} actions={props.actions as JSX.Element}>{props.children}</FluentMessageBar>;
