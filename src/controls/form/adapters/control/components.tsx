import type { IField } from "@talxis/client-libraries";
import { ControlRenderer } from "./renderer";
import { IControlErrorRenderProps } from "../../ui/control/error";
import { FormUi } from "../../ui";

export type { IControlErrorRenderProps } from "../../ui/control/error";

/** What a form control is handed. */
export interface IControlRenderProps {
    field: IField;
    /** The control's id in the form, such as a FormXml control id. */
    id?: string;
    disabled: boolean;
}

/** The replaceable pieces of a form control. */
export interface IControlComponents {
    /** What the control and its error are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => React.ReactNode;
    /** Defaults to `Form.Control.Renderer`. */
    onRenderControl: (props: IControlRenderProps) => React.ReactNode;
    /** The field's validation error below the control; defaults to `Form.Ui.Control.Error`. */
    onRenderError: (props: IControlErrorRenderProps) => React.ReactNode;
}

/** The defaults for {@link IControlComponents}. */
export const ControlComponents: IControlComponents = {
    onRender: props => <div {...props} />,
    onRenderControl: props => <ControlRenderer {...props} />,
    onRenderError: props => <FormUi.Control.Error {...props} />,
};
