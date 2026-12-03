import { useMemo } from "react";
import { DatasetControlUiEditColumnsPanelFooterComponents, IDatasetControlUiEditColumnsPanelFooterComponents } from "./components";
import { getDatasetControlUiEditColumnsPanelFooterStyles } from "./styles";

export interface IDatasetControlUiEditColumnsPanelFooterProps {
    saveText: string;
    cancelText: string;
    /** Disables the save button. */
    isSaveDisabled?: boolean;
    onSave: () => void;
    onCancel: () => void;
    components?: Partial<IDatasetControlUiEditColumnsPanelFooterComponents>;
}

/** The column editor's save and cancel buttons. */
export const DatasetControlUiEditColumnsPanelFooter = (props: IDatasetControlUiEditColumnsPanelFooterProps) => {
    const styles = useMemo(() => getDatasetControlUiEditColumnsPanelFooterStyles(), []);
    const components = { ...DatasetControlUiEditColumnsPanelFooterComponents, ...props.components };
    return components.onRender({
        className: styles.footer,
        children: <>
            {components.onRenderSaveButton({ text: props.saveText, disabled: props.isSaveDisabled, onSave: props.onSave })}
            {components.onRenderCancelButton({ text: props.cancelText, onCancel: props.onCancel })}
        </>,
    });
};
