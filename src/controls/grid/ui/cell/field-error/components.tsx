import { ErrorIcon } from "./icon";

/** What the icon of an invalid cell is handed. */
export interface IErrorIconRenderProps {
    className: string;
    /** What is wrong with the value. */
    message: string;
}

/** The replaceable pieces of what a cell says about an invalid value. */
export interface IFieldErrorComponents {
    /** What marks the cell's edges. */
    onRenderOutline: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The icon carrying the message; defaults to `Grid.Ui.Cell.FieldError.Icon`. */
    onRenderIcon: (props: IErrorIconRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IFieldErrorComponents}. */
export const FieldErrorComponents: IFieldErrorComponents = {
    onRenderOutline: props => <div {...props} />,
    onRenderIcon: props => <ErrorIcon {...props} />,
};
