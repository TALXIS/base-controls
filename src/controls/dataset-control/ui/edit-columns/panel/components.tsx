import type { IUiCommand } from "@ui";
import type { IPanelFooterComponents } from "./footer";
import { PanelDrawer } from "./drawer";
import { PanelCommands } from "./commands";

/** What the column editor's panel is handed. */
export interface IColumnsPanelRenderProps {
    title: string;
    /** What a click outside the panel is told apart from a layer opened over it by. */
    contentRef: React.RefObject<HTMLDivElement>;
    /** The content. */
    children?: React.ReactNode;
    /** The save and cancel buttons. */
    footer: React.ReactNode;
    /** Closes the panel without saving. */
    onDismiss: () => void;
}

/** What the panel's content is handed. */
export interface IColumnsPanelContentRenderProps {
    className: string;
    contentRef: React.RefObject<HTMLDivElement>;
    /** The commands, the selectors and the column list. */
    children?: React.ReactNode;
}

/** What the commands above the selectors are handed. */
export interface IPanelCommandsRenderProps {
    className: string;
    commands: IUiCommand[];
}

/** The replaceable pieces of the column editor's panel. */
export interface IColumnsPanelComponents {
    /** The panel; defaults to `DatasetControl.Ui.EditColumns.Panel.Drawer`. */
    onRender: (props: IColumnsPanelRenderProps) => JSX.Element | null;
    onRenderContent: (props: IColumnsPanelContentRenderProps) => JSX.Element | null;
    /** Above the selectors; defaults to `DatasetControl.Ui.EditColumns.Panel.Commands`. */
    onRenderCommands: (props: IPanelCommandsRenderProps) => JSX.Element | null;
    /** The save and cancel buttons. */
    footer?: Partial<IPanelFooterComponents>;
}

/** The defaults for {@link IColumnsPanelComponents}. */
export const ColumnsPanelComponents: IColumnsPanelComponents = {
    onRender: props => <PanelDrawer {...props} />,
    onRenderContent: props => <div ref={props.contentRef} className={props.className}>{props.children}</div>,
    onRenderCommands: props => <PanelCommands {...props} />,
};
