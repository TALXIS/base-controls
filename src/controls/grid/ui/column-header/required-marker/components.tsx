import { MarkerText } from "./text";

/** What the required marker is handed. */
export interface IRequiredMarkerRenderProps {
    className: string;
}

/** The replaceable pieces of what says a column asks for a value. */
export interface IRequiredMarkerComponents {
    /** Defaults to `Grid.Ui.ColumnHeader.RequiredMarker.Text`. */
    onRender: (props: IRequiredMarkerRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IRequiredMarkerComponents}. */
export const RequiredMarkerComponents: IRequiredMarkerComponents = {
    onRender: props => <MarkerText {...props} />,
};
