import { IRibbonRenderProps } from "../../ui/ribbon/command-bar";
import { FormUi } from "../../ui";

export type { FormSaveState, IRibbonRenderProps } from "../../ui/ribbon/command-bar";

/** The replaceable pieces of the form's ribbon. */
export interface IRibbonComponents {
    /** Defaults to `Form.Ui.Ribbon.CommandBar`. */
    onRender: (props: IRibbonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IRibbonComponents}. */
export const RibbonComponents: IRibbonComponents = {
    onRender: props => <FormUi.Ribbon.CommandBar {...props} />,
};
