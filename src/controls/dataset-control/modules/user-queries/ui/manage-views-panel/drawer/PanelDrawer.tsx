import { PanelType } from "@fluentui/react";
import { Panel } from "@ui/surfaces/panel/Panel";
import type { IManageViewsPanelRenderProps } from "../components";

/** A medium, light-dismissed Fluent panel with the close button in its footer. */
export const PanelDrawer = (props: IManageViewsPanelRenderProps) => <Panel
    isOpen
    type={PanelType.medium}
    className={props.className}
    headerText={props.title}
    onDismiss={() => props.onDismiss()}
    //its grid's menus and the delete confirmation open in layers outside the panel
    onOuterClick={() => undefined}
    isLightDismiss
    onRenderFooterContent={() => <>{props.footer}</>}>
    {props.children}
</Panel>;
