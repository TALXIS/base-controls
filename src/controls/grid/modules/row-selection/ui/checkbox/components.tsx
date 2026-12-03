import { Checkbox } from "@fluentui/react";
import type { IUiCheckboxRenderProps } from "@ui/slots";

/** What the checkbox is handed. */
export type IRowSelectionUiCheckboxRenderProps = IUiCheckboxRenderProps;

/** The replaceable pieces of a row's checkbox. */
export interface IRowSelectionUiCheckboxComponents {
    /** What the checkbox is drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderCheckbox: (props: IRowSelectionUiCheckboxRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IRowSelectionUiCheckboxComponents}. */
export const RowSelectionUiCheckboxComponents: IRowSelectionUiCheckboxComponents = {
    onRender: props => <div {...props} />,
    onRenderCheckbox: props => <Checkbox className={props.className} checked={props.checked} indeterminate={props.indeterminate} disabled={props.disabled} ariaLabel={props.ariaLabel} onChange={() => props.onToggle()} />,
};
