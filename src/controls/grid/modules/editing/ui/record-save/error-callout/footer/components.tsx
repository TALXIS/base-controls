import { DefaultButton } from "@fluentui/react";

/** What the dismiss button is handed. */
export interface IRecordSaveUiErrorCalloutDismissButtonRenderProps {
    text: string;
    /** Clears the failure. */
    onClear: () => void;
}

/** The replaceable pieces of the error callout's footer. */
export interface IRecordSaveUiErrorCalloutFooterComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderDismissButton: (props: IRecordSaveUiErrorCalloutDismissButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IRecordSaveUiErrorCalloutFooterComponents}. */
export const RecordSaveUiErrorCalloutFooterComponents: IRecordSaveUiErrorCalloutFooterComponents = {
    onRender: props => <div {...props} />,
    onRenderDismissButton: props => <DefaultButton text={props.text} onClick={() => props.onClear()} />,
};
