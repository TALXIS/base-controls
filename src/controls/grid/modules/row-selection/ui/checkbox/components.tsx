import { CheckboxInput } from "./checkbox/CheckboxInput";
import type { IUiCheckboxRenderProps } from "@ui/slots";

/** What the checkbox is handed. */
export type ICheckboxRenderProps = IUiCheckboxRenderProps;

/** The replaceable pieces of a row's checkbox. */
export interface ICheckboxComponents {
    /** What the checkbox is drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `Grid.RowSelection.Ui.Checkbox.Checkbox`. */
    onRenderCheckbox: (props: ICheckboxRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICheckboxComponents}. */
export const CheckboxComponents: ICheckboxComponents = {
    onRender: props => <div {...props} />,
    onRenderCheckbox: props => <CheckboxInput {...props} />,
};
