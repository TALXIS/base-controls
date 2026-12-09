import { DefaultButton, PrimaryButton } from "@fluentui/react";

/** What the save button is handed. */
export interface IDatasetControlUiEditColumnsPanelSaveButtonRenderProps {
    text: string;
    disabled?: boolean;
    onSave: () => void;
}

/** What the cancel button is handed. */
export interface IDatasetControlUiEditColumnsPanelCancelButtonRenderProps {
    text: string;
    onCancel: () => void;
}

/** The replaceable pieces of the panel's footer. */
export interface IDatasetControlUiEditColumnsPanelFooterComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderSaveButton: (props: IDatasetControlUiEditColumnsPanelSaveButtonRenderProps) => JSX.Element | null;
    onRenderCancelButton: (props: IDatasetControlUiEditColumnsPanelCancelButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IDatasetControlUiEditColumnsPanelFooterComponents}. */
export const DatasetControlUiEditColumnsPanelFooterComponents: IDatasetControlUiEditColumnsPanelFooterComponents = {
    onRender: props => <div {...props} />,
    onRenderSaveButton: props => <PrimaryButton text={props.text} disabled={props.disabled} onClick={() => props.onSave()} />,
    onRenderCancelButton: props => <DefaultButton text={props.text} onClick={() => props.onCancel()} />,
};
