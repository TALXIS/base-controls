import { HeaderCheckboxInput } from "./checkbox";
import type { IUiCheckboxRenderProps } from "@ui/slots";

/** What the checkbox is handed. */
export type IHeaderCheckboxRenderProps = IUiCheckboxRenderProps;

/** The replaceable pieces of the checkbox that selects every row. */
export interface IHeaderCheckboxComponents {
    /** What the checkbox is drawn in, drawn even while the checkbox is not. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `Grid.RowSelection.Ui.HeaderCheckbox.Checkbox`. */
    onRenderCheckbox: (props: IHeaderCheckboxRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IHeaderCheckboxComponents}. */
export const HeaderCheckboxComponents: IHeaderCheckboxComponents = {
    onRender: props => <div {...props} />,
    onRenderCheckbox: props => <HeaderCheckboxInput {...props} />,
};
