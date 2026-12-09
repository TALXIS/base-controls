import { Notifications as FormNotifications } from "../../../../adapters/notifications";
import { INotification } from "../../form-xml-form";
import { useXrmNotifications } from "./useXrmNotifications";
import { useXrmFormComponents } from "../root/context";

const getNotifications = (notifications: INotification[]) => {
    return notifications.map(notification => ({
        text: notification.message,
        level: notification.level
    }));
}

export const Notifications = () => {
    const messages = getNotifications(useXrmNotifications());
    const components = useXrmFormComponents();

    return <FormNotifications messages={messages} components={components.notifications} />
}