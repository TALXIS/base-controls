import { IRuntimeNotificationsEvents, useEventEmitter, useRerender } from "@core";
import { INotificationMessageBarComponents, NotificationMessageBar } from "@ui/notifications";
import { useRuntime } from "../root";

export interface INotificationBarProps {
    components?: Partial<INotificationMessageBarComponents>;
}

/** Draws the messages of the runtime's `notifications`. */
export const NotificationBar = (props: INotificationBarProps) => {
    const { notifications } = useRuntime();
    const { rerender } = useRerender();
    useEventEmitter<IRuntimeNotificationsEvents>(notifications.events, 'onNotificationsChanged', rerender);
    return <NotificationMessageBar.Root messages={notifications.getMessages()} components={props.components} />;
};
