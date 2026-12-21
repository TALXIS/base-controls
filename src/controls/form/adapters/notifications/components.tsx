import type { INotificationMessage } from "@core";
import { NotificationMessageBar } from "@ui/notifications";

/** What the form's notifications are handed. */
export interface INotificationsRenderProps {
    /** The messages passed in, then the record's validation messages. */
    messages: INotificationMessage[];
}

/** The replaceable pieces of the form's notifications. */
export interface INotificationsComponents {
    /** Defaults to `NotificationMessageBar`. */
    onRender: (props: INotificationsRenderProps) => JSX.Element | null;
}

/** The defaults for {@link INotificationsComponents}. */
export const NotificationsComponents: INotificationsComponents = {
    onRender: props => <NotificationMessageBar.Root {...props} />,
};
