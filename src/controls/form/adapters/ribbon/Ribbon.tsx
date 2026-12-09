import { useTheme } from "@theme";
import { useMemo } from "react";
import { RibbonComponents, FormSaveState, IRibbonComponents } from "./components";
import { getCommandBarStyles } from "../../ui/ribbon/command-bar/styles";
import { useForm } from "../root/context";
import { useEventEmitter, useRerender } from "@core";
import { useLabels } from "@labels";
import React from "react";
import { FORM_LABELS } from "../../labels";

/** Props for `Form.Ribbon`. */
export interface IRibbonProps {
    onSave?: () => void;
    components?: Partial<IRibbonComponents>;
}

const SUCCESS_STATE_TIMEOUT = 2000;

/** A save button that shows the save's progress, and a warning while there are unsaved changes. */
export const Ribbon = (props: IRibbonProps) => {
    const { onSave } = props;
    const form = useForm();
    const record = form.getRecord();

    //a failed save has already reached onError
    const saveQuietly = async () => {
        try {
            await form.save();
        }
        catch { }
    };
    const isDirty = form.isDirty();
    const theme = useTheme();
    const components = { ...RibbonComponents, ...props.components };
    const labels = useLabels(FORM_LABELS);
    const [saveButtonState, setSaveButtonState] = React.useState<FormSaveState>('save');
    const successStateTimeout = React.useRef<number | null>(null);
    const { rerender } = useRerender();
    const styles = useMemo(() => getCommandBarStyles(theme, saveButtonState), [theme, saveButtonState]);

    useEventEmitter(record, ['onFieldValueChanged'], rerender);
    useEventEmitter(form.events, 'onError', () => setSaveButtonState('save'));

    const clearSuccessStateTimeout = () => {
        if (successStateTimeout.current === null) {
            return;
        }

        window.clearTimeout(successStateTimeout.current);
        successStateTimeout.current = null;
    };

    React.useEffect(() => {
        return () => clearSuccessStateTimeout();
    }, []);

    useEventEmitter(form.events, ['onBeforeSave'], () => {
        clearSuccessStateTimeout();
        setSaveButtonState('saving');
    });

    useEventEmitter(form.events, ['onAfterSave'], ({ success }: { success: boolean }) => {
        clearSuccessStateTimeout();

        if (!success) {
            setSaveButtonState('save');
            return;
        }

        setSaveButtonState('saved');
        successStateTimeout.current = window.setTimeout(() => {
            setSaveButtonState('save');
            successStateTimeout.current = null;
        }, SUCCESS_STATE_TIMEOUT);
    });

    const getSaveText = () => {
        if (saveButtonState === 'saving') {
            return labels.get('form.saving');
        }

        if (saveButtonState === 'saved') {
            return labels.get('form.saved');
        }

        return labels.get('form.save');
    };

    return components.onRender({
        className: styles.ribbon,
        saveState: saveButtonState,
        saveText: getSaveText(),
        unsavedChangesText: isDirty ? labels.get('form.unsavedChanges') : undefined,
        onSave: () => onSave ? onSave() : saveQuietly(),
    });
};
