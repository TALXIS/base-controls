import { MessageBar, MessageBarType } from "@fluentui/react";
import type { IFormV2UiCellLabelComponents } from "./label";

/** How much a cell's field asks to be filled in. */
export type FormV2UiCellRequiredLevel = 'none' | 'required' | 'recommended';

/** What a cell's error is handed. */
export interface IFormV2UiCellErrorRenderProps {
    message: string;
}

/** The replaceable pieces of a cell. */
export interface IFormV2UiCellComponents {
    /** The cell's box, holding its label and control. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement> & { 'data-id'?: string }) => JSX.Element | null;
    /** The control with its error below. */
    onRenderControl: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The error below the control. */
    onRenderError: (props: IFormV2UiCellErrorRenderProps) => JSX.Element | null;
    /** The label with its required mark and lock. */
    label?: Partial<IFormV2UiCellLabelComponents>;
}

/** The defaults for {@link IFormV2UiCellComponents}. */
export const FormV2UiCellComponents: IFormV2UiCellComponents = {
    onRender: props => <div {...props} />,
    onRenderControl: props => <div {...props} />,
    onRenderError: props => <MessageBar messageBarType={MessageBarType.error}>{props.message}</MessageBar>,
};
