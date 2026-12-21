import { ControlComponents } from "../../../../adapters/control/components";
import { RibbonComponents } from "../../../../adapters/ribbon/components";
import { NotificationsComponents } from "../../../../adapters/notifications/components";
import { TabsComponents } from "../../../../ui/tabs/components";
import { IXrmFormComponents } from "../../interfaces";

export const XrmFormComponents: IXrmFormComponents = {
    control: ControlComponents,
    tabs: TabsComponents,
    ribbon: RibbonComponents,
    notifications: NotificationsComponents
}
