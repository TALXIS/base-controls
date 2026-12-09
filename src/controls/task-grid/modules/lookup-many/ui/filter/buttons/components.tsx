import { DefaultButton, PrimaryButton } from "@fluentui/react";

/** What the apply button is handed. */
export interface ILookupManyUiFilterApplyButtonRenderProps {
    text: string;
    onApply: () => void;
}

/** What the clear button is handed. */
export interface ILookupManyUiFilterClearButtonRenderProps {
    text: string;
    disabled: boolean;
    onClear: () => void;
}

/** The replaceable pieces of the filter's buttons. */
export interface ILookupManyUiFilterButtonsComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderApplyButton: (props: ILookupManyUiFilterApplyButtonRenderProps) => JSX.Element | null;
    onRenderClearButton: (props: ILookupManyUiFilterClearButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ILookupManyUiFilterButtonsComponents}. */
export const LookupManyUiFilterButtonsComponents: ILookupManyUiFilterButtonsComponents = {
    onRender: props => <div {...props} />,
    onRenderApplyButton: props => <PrimaryButton text={props.text} onClick={() => props.onApply()} />,
    onRenderClearButton: props => <DefaultButton text={props.text} disabled={props.disabled} onClick={() => props.onClear()} />,
};
