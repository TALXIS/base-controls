import { PanelDrawer } from "./drawer";
import { CloseButton } from "./close-button";

/** What the manage views panel is handed. */
export interface IManageViewsPanelRenderProps {
    className: string;
    title: string;
    /** What lists the views. */
    children?: React.ReactNode;
    /** The close button. */
    footer: React.ReactNode;
    onDismiss: () => void;
}

/** What the panel's close button is handed. */
export interface ICloseButtonRenderProps {
    text: string;
    onClose: () => void;
}

/** The replaceable pieces of the panel the user's views are managed in. */
export interface IManageViewsPanelComponents {
    /** The panel; defaults to `DatasetControl.UserQueries.Ui.ManageViewsPanel.Drawer`. */
    onRender: (props: IManageViewsPanelRenderProps) => JSX.Element | null;
    /** Defaults to `DatasetControl.UserQueries.Ui.ManageViewsPanel.CloseButton`. */
    onRenderCloseButton: (props: ICloseButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IManageViewsPanelComponents}. */
export const ManageViewsPanelComponents: IManageViewsPanelComponents = {
    onRender: props => <PanelDrawer {...props} />,
    onRenderCloseButton: props => <CloseButton {...props} />,
};
