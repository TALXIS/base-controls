import { useRerender, useEventEmitter } from "@core";
import { useFormXmlModel } from "../root/context";

export const useXrmNotifications = () => {
    const form = useFormXmlModel();
    const { rerender } = useRerender();
    useEventEmitter(form.events, "onNotificationsChanged", rerender);

    return form.getNotifications();
}