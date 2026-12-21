import { CellError } from "./error";
import type { ICellLabelComponents } from "./label";

/** How much a cell's field asks to be filled in. */
export type CellRequiredLevel = 'none' | 'required' | 'recommended';

/** What a cell's error is handed. */
export interface ICellErrorRenderProps {
    message: string;
}

/** The replaceable pieces of a cell. */
export interface ICellComponents {
    /** The cell's box, holding its label and control. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement> & { 'data-id'?: string }) => JSX.Element | null;
    /** The control with its error below. */
    onRenderControl: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The error below the control; defaults to `FormV2.Ui.Cell.Error`. */
    onRenderError: (props: ICellErrorRenderProps) => JSX.Element | null;
    /** The label with its required mark and lock. */
    label?: Partial<ICellLabelComponents>;
}

/** The defaults for {@link ICellComponents}. */
export const CellComponents: ICellComponents = {
    onRender: props => <div {...props} />,
    onRenderControl: props => <div {...props} />,
    onRenderError: props => <CellError {...props} />,
};
