import { CommandBar } from "@legacy";
import { IUiCommand, Panel, toCommandBarItem } from "@ui";
import type { IDatasetControlUiEditColumnsPanelFooterComponents } from "./footer";

/** What the column editor's panel is handed. */
export interface IDatasetControlUiEditColumnsPanelRenderProps {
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
export interface IDatasetControlUiEditColumnsPanelContentRenderProps {
    className: string;
    contentRef: React.RefObject<HTMLDivElement>;
    /** The commands, the selectors and the column list. */
    children?: React.ReactNode;
}

/** What the commands above the selectors are handed. */
export interface IDatasetControlUiEditColumnsPanelCommandsRenderProps {
    className: string;
    commands: IUiCommand[];
}

/** The replaceable pieces of the column editor's panel. */
export interface IDatasetControlUiEditColumnsPanelComponents {
    /** The panel. */
    onRender: (props: IDatasetControlUiEditColumnsPanelRenderProps) => JSX.Element | null;
    onRenderContent: (props: IDatasetControlUiEditColumnsPanelContentRenderProps) => JSX.Element | null;
    /** Above the selectors; not drawn without commands. */
    onRenderCommands: (props: IDatasetControlUiEditColumnsPanelCommandsRenderProps) => JSX.Element | null;
    /** The save and cancel buttons. */
    footer?: Partial<IDatasetControlUiEditColumnsPanelFooterComponents>;
}

const EditColumnsPanel = (props: IDatasetControlUiEditColumnsPanelRenderProps) => {
    const contentRef = props.contentRef;
    //a panel or dialog opened from the editor sits in a layer of its own
    const onOuterClick = (event?: React.MouseEvent<HTMLDivElement>) => {
        const layer = (event?.target as HTMLElement | undefined)?.closest('.ms-Layer');
        if (!layer || layer.contains(contentRef.current)) {
            props.onDismiss();
        }
    };
    return <Panel
        isOpen
        headerText={props.title}
        //Escape would drop the edit without asking
        onDismiss={event => (event as KeyboardEvent | undefined)?.key === 'Escape' ? event?.preventDefault() : props.onDismiss()}
        onOuterClick={onOuterClick}
        onRenderFooterContent={() => <>{props.footer}</>}>
        {props.children}
    </Panel>;
};

/** The defaults for {@link IDatasetControlUiEditColumnsPanelComponents}. */
export const DatasetControlUiEditColumnsPanelComponents: IDatasetControlUiEditColumnsPanelComponents = {
    onRender: props => <EditColumnsPanel {...props} />,
    onRenderContent: props => <div ref={props.contentRef} className={props.className}>{props.children}</div>,
    onRenderCommands: props => props.commands.length > 0 ? <CommandBar className={props.className} items={props.commands.map(command => toCommandBarItem(command))} /> : null,
};
