/** What the marker's column is handed. */
export interface IMarkerUiColumnRenderProps {
    className: string;
    /** Its offset at the marker's date. */
    left: number;
    children?: React.ReactNode;
}

/** The replaceable pieces of the column that places one marker. */
export interface IMarkerUiColumnComponents {
    /** Sits at the marker's date and holds its track and scale. */
    onRender: (props: IMarkerUiColumnRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IMarkerUiColumnComponents}. */
export const MarkerUiColumnComponents: IMarkerUiColumnComponents = {
    onRender: props => <div className={props.className} style={{ left: props.left }}>{props.children}</div>,
};
