import { useMemo, useRef } from "react";
import type { IUiCommand } from "@ui";
import { DatasetControlUiEditColumnsPanelComponents, IDatasetControlUiEditColumnsPanelComponents } from "./components";
import { getDatasetControlUiEditColumnsPanelStyles } from "./styles";
import { DatasetControlUiEditColumnsPanelFooter } from "./footer";

/** Props for the panel the column editor sits in, as plain UI. */
export interface IDatasetControlUiEditColumnsPanelProps {
    /** The panel's header. */
    title: string;
    /** The save button's text. */
    saveText: string;
    /** The cancel button's text. */
    cancelText: string;
    /** Disables the save button. */
    isSaveDisabled?: boolean;
    /** Called by the save button. */
    onSave: () => void;
    /** Called by the cancel button and on closing the panel. */
    onDismiss: () => void;
    /** Drawn above the selectors. */
    commands?: IUiCommand[];
    /** The selectors and the column list. */
    children?: React.ReactNode;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlUiEditColumnsPanelComponents>;
}

/** The column editor's panel, with Save and Cancel under what it holds. */
export const DatasetControlUiEditColumnsPanel = (props: IDatasetControlUiEditColumnsPanelProps) => {
    const components = { ...DatasetControlUiEditColumnsPanelComponents, ...props.components };
    const styles = useMemo(() => getDatasetControlUiEditColumnsPanelStyles(), []);
    const contentRef = useRef<HTMLDivElement>(null);
    return components.onRender({
        title: props.title,
        contentRef,
        onDismiss: props.onDismiss,
        footer: <DatasetControlUiEditColumnsPanelFooter
            saveText={props.saveText}
            cancelText={props.cancelText}
            isSaveDisabled={props.isSaveDisabled}
            onSave={props.onSave}
            onCancel={props.onDismiss}
            components={components.footer} />,
        children: components.onRenderContent({
            className: styles.content,
            contentRef,
            children: <>
                {components.onRenderCommands({ className: styles.commands, commands: props.commands ?? [] })}
                {props.children}
            </>,
        }),
    });
};
