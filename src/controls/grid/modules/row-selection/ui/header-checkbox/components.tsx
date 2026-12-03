import { Checkbox } from "@fluentui/react";
import type { IUiCheckboxRenderProps } from "@ui/slots";

/** What the checkbox is handed. */
export type IRowSelectionUiHeaderCheckboxRenderProps = IUiCheckboxRenderProps;

/** The replaceable pieces of the checkbox that selects every row. */
export interface IRowSelectionUiHeaderCheckboxComponents {
    /** What the checkbox is drawn in, drawn even while the checkbox is not. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderCheckbox: (props: IRowSelectionUiHeaderCheckboxRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IRowSelectionUiHeaderCheckboxComponents}. */
export const RowSelectionUiHeaderCheckboxComponents: IRowSelectionUiHeaderCheckboxComponents = {
    onRender: props => <div {...props} />,
    onRenderCheckbox: props => <Checkbox className={props.className} checked={props.checked} indeterminate={props.indeterminate} disabled={props.disabled} ariaLabel={props.ariaLabel} onChange={() => props.onToggle()} />,
};
