import { MessageBar, MessageBarType } from "@fluentui/react";
import type { IField } from "@talxis/client-libraries";
import { ControlRenderer } from "./control-renderer";

/** What a form control is handed. */
export interface IControlRenderProps {
    field: IField;
    /** The control's id in the form, such as a FormXml control id. */
    id?: string;
    disabled: boolean;
}

/** What a control's validation error is handed. */
export interface IControlErrorRenderProps {
    message: string;
}

/** The replaceable pieces of a form control. */
export interface IControlComponents {
    /** What the control and its error are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => React.ReactNode;
    onRenderControl: (props: IControlRenderProps) => React.ReactNode;
    /** The field's validation error below the control. */
    onRenderError: (props: IControlErrorRenderProps) => React.ReactNode;
}

/** The defaults for {@link IControlComponents}. */
export const ControlComponents: IControlComponents = {
    onRender: props => <div {...props} />,
    onRenderControl: props => <ControlRenderer {...props} />,
    onRenderError: props => <MessageBar messageBarType={MessageBarType.error}>{props.message}</MessageBar>,
};
