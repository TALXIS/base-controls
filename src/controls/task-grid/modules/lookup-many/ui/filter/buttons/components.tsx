import { ApplyButton } from "./apply-button";
import { ClearButton } from "./clear-button";

/** What the apply button is handed. */
export interface IFilterApplyButtonRenderProps {
    text: string;
    onApply: () => void;
}

/** What the clear button is handed. */
export interface IFilterClearButtonRenderProps {
    text: string;
    disabled: boolean;
    onClear: () => void;
}

/** The replaceable pieces of the filter's buttons. */
export interface IFilterButtonsComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `TaskGrid.LookupMany.Ui.Filter.Buttons.ApplyButton`. */
    onRenderApplyButton: (props: IFilterApplyButtonRenderProps) => JSX.Element | null;
    /** Defaults to `TaskGrid.LookupMany.Ui.Filter.Buttons.ClearButton`. */
    onRenderClearButton: (props: IFilterClearButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IFilterButtonsComponents}. */
export const FilterButtonsComponents: IFilterButtonsComponents = {
    onRender: props => <div {...props} />,
    onRenderApplyButton: props => <ApplyButton {...props} />,
    onRenderClearButton: props => <ClearButton {...props} />,
};
