import { ColumnBox } from "./box";
/** What the marker's column is handed. */
export interface IColumnRenderProps {
    className: string;
    /** Its offset at the marker's date. */
    left: number;
    children?: React.ReactNode;
}

/** The replaceable pieces of the column that places one marker. */
export interface IColumnComponents {
    /** Sits at the marker's date and holds its track and scale; defaults to `TaskGantt.Markers.Ui.Column.Box`. */
    onRender: (props: IColumnRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IColumnComponents}. */
export const ColumnComponents: IColumnComponents = {
    onRender: props => <ColumnBox {...props} />,
};
