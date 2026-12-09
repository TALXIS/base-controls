import { MessageBar as FluentMessageBar, MessageBarType } from "@fluentui/react";
import { INotificationMessage } from "@core";
import type { INotificationMessageBarRenderProps } from "../components";

const MESSAGE_BAR_TYPES: Record<INotificationMessage['level'], MessageBarType> = {
    ERROR: MessageBarType.error,
    WARNING: MessageBarType.warning,
    SUCCESS: MessageBarType.success,
    INFO: MessageBarType.info,
};

/** A Fluent message bar of the level's type. */
export const MessageBar = (props: INotificationMessageBarRenderProps) => <FluentMessageBar className={props.className} messageBarType={MESSAGE_BAR_TYPES[props.level]} actions={props.actions as JSX.Element | undefined} onDismiss={props.onDismiss}>{props.children}</FluentMessageBar>;
