import { IRuntimeNotificationsEvents, RuntimeNotifications, useEventEmitter, useRerender } from "@core";
import { INotificationMessageBarComponents, NotificationMessageBar } from "@ui/notifications";
import { useProvidePart } from "../root";

export interface INotificationBarProps {
    components?: Partial<INotificationMessageBarComponents>;
}

/** Provides the runtime's `notifications` part and draws its messages. */
export const NotificationBar = (props: INotificationBarProps) => {
    const notifications = useProvidePart('notifications', () => new RuntimeNotifications());
    const { rerender } = useRerender();
    useEventEmitter<IRuntimeNotificationsEvents>(notifications.events, 'onNotificationsChanged', rerender);
    return <NotificationMessageBar.Root messages={notifications.getMessages()} components={props.components} />;
};
