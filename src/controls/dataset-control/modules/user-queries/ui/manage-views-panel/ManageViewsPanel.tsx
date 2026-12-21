import { useMemo } from "react";
import { IManageViewsPanelComponents, ManageViewsPanelComponents } from "./components";
import { getManageViewsPanelStyles } from "./styles";
import { PanelDrawer } from "./drawer";
import { CloseButton } from "./close-button";

/** Props for the panel the user's views are managed in, as plain UI. */
export interface IManageViewsPanelProps {
    title: string;
    closeText: string;
    /** What lists the views. */
    children?: React.ReactNode;
    /** Called by the close button and on closing the panel. */
    onDismiss: () => void;
    /** Replacements for its slots. */
    components?: Partial<IManageViewsPanelComponents>;
}

const ManageViewsPanelRoot = (props: IManageViewsPanelProps) => {
    const components = { ...ManageViewsPanelComponents, ...props.components };
    const styles = useMemo(() => getManageViewsPanelStyles(), []);

    return components.onRender({
        className: styles.userQueriesManageViewsPanel,
        title: props.title,
        onDismiss: props.onDismiss,
        footer: components.onRenderCloseButton({ text: props.closeText, onClose: props.onDismiss }),
        children: props.children,
    });
};

/** A panel holding the list of the user's views, with Close in its footer. */
export const ManageViewsPanel = Object.assign(ManageViewsPanelRoot, {
    /** The Fluent panel. */
    Drawer: PanelDrawer,
    /** The close button in its footer. */
    CloseButton,
});
