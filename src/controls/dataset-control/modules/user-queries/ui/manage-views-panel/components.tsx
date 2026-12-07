import { DefaultButton, PanelType } from "@fluentui/react";
import { Panel } from "@ui/surfaces/panel/Panel";

/** What the manage views panel is handed. */
export interface IUserQueriesUiManageViewsPanelRenderProps {
    className: string;
    title: string;
    /** What lists the views. */
    children?: React.ReactNode;
    /** The close button. */
    footer: React.ReactNode;
    onDismiss: () => void;
}

/** What the panel's close button is handed. */
export interface IUserQueriesUiManageViewsPanelCloseButtonRenderProps {
    text: string;
    onClose: () => void;
}

/** The replaceable pieces of the panel the user's views are managed in. */
export interface IUserQueriesUiManageViewsPanelComponents {
    onRender: (props: IUserQueriesUiManageViewsPanelRenderProps) => JSX.Element | null;
    onRenderCloseButton: (props: IUserQueriesUiManageViewsPanelCloseButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IUserQueriesUiManageViewsPanelComponents}. */
export const UserQueriesUiManageViewsPanelComponents: IUserQueriesUiManageViewsPanelComponents = {
    onRender: props => <Panel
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
    </Panel>,
    onRenderCloseButton: props => <DefaultButton text={props.text} onClick={() => props.onClose()} />,
};
