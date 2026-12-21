import { useMemo } from "react";
import { PanelFooterComponents, IPanelFooterComponents } from "./components";
import { getPanelFooterStyles } from "./styles";
import { SaveButton } from "./save-button";
import { CancelButton } from "./cancel-button";

export interface IPanelFooterProps {
    saveText: string;
    cancelText: string;
    /** Disables the save button. */
    isSaveDisabled?: boolean;
    onSave: () => void;
    onCancel: () => void;
    components?: Partial<IPanelFooterComponents>;
}

const PanelFooterRoot = (props: IPanelFooterProps) => {
    const styles = useMemo(() => getPanelFooterStyles(), []);
    const components = { ...PanelFooterComponents, ...props.components };
    return components.onRender({
        className: styles.footer,
        children: <>
            {components.onRenderSaveButton({ text: props.saveText, disabled: props.isSaveDisabled, onSave: props.onSave })}
            {components.onRenderCancelButton({ text: props.cancelText, onCancel: props.onCancel })}
        </>,
    });
};

/** The column editor's save and cancel buttons. */
export const PanelFooter = Object.assign(PanelFooterRoot, {
    /** The save button. */
    SaveButton,
    /** The cancel button. */
    CancelButton,
});
