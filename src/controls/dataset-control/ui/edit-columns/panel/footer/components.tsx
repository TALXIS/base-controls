import { SaveButton } from "./save-button";
import { CancelButton } from "./cancel-button";

/** What the save button is handed. */
export interface ISaveButtonRenderProps {
    text: string;
    disabled?: boolean;
    onSave: () => void;
}

/** What the cancel button is handed. */
export interface ICancelButtonRenderProps {
    text: string;
    onCancel: () => void;
}

/** The replaceable pieces of the panel's footer. */
export interface IPanelFooterComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `DatasetControl.Ui.EditColumns.Panel.Footer.SaveButton`. */
    onRenderSaveButton: (props: ISaveButtonRenderProps) => JSX.Element | null;
    /** Defaults to `DatasetControl.Ui.EditColumns.Panel.Footer.CancelButton`. */
    onRenderCancelButton: (props: ICancelButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IPanelFooterComponents}. */
export const PanelFooterComponents: IPanelFooterComponents = {
    onRender: props => <div {...props} />,
    onRenderSaveButton: props => <SaveButton {...props} />,
    onRenderCancelButton: props => <CancelButton {...props} />,
};
