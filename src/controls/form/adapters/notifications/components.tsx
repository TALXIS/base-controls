import type { INotificationMessage } from "@core";
import { NotificationMessageBar } from "@ui/notifications";

/** What the form's notifications are handed. */
export interface IFormNotificationsRenderProps {
    /** The messages passed in, then the record's validation messages. */
    messages: INotificationMessage[];
}

/** The replaceable pieces of the form's notifications. */
export interface IFormNotificationsComponents {
    onRender: (props: IFormNotificationsRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IFormNotificationsComponents}. */
export const FormNotificationsComponents: IFormNotificationsComponents = {
    onRender: props => <NotificationMessageBar messages={props.messages} />,
};
