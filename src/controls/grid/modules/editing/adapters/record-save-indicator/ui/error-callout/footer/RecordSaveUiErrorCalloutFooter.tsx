import { useMemo } from "react";
import { IRecordSaveUiErrorCalloutFooterComponents, RecordSaveUiErrorCalloutFooterComponents } from "./components";
import { getRecordSaveUiErrorCalloutFooterStyles } from "./styles";

export interface IRecordSaveUiErrorCalloutFooterProps {
    dismissText: string;
    /** Clears the failure. */
    onClear: () => void;
    components?: Partial<IRecordSaveUiErrorCalloutFooterComponents>;
}

/** The error callout's dismiss button. */
export const RecordSaveUiErrorCalloutFooter = (props: IRecordSaveUiErrorCalloutFooterProps) => {
    const styles = useMemo(() => getRecordSaveUiErrorCalloutFooterStyles(), []);
    const components = { ...RecordSaveUiErrorCalloutFooterComponents, ...props.components };
    return components.onRender({
        className: styles.footer,
        children: components.onRenderDismissButton({ text: props.dismissText, onClear: props.onClear }),
    });
};
