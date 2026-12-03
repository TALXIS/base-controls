/** What the box a row is resized from is handed. */
export interface ICellUiResizeGripRenderProps {
    className: string;
    /** Measured as the drag starts. */
    rootRef: React.RefObject<HTMLDivElement>;
    children?: React.ReactNode;
}

/** What the grip is handed. */
export interface ICellUiResizeGripGripRenderProps {
    className: string;
    /** Listened on for the drag. */
    gripRef: React.RefObject<HTMLDivElement>;
}

/** The replaceable pieces of what a row is dragged taller by. */
export interface ICellUiResizeGripComponents {
    /** What the cell's content and the grip are drawn in. */
    onRender: (props: ICellUiResizeGripRenderProps) => JSX.Element | null;
    /** What the drag is started from. */
    onRenderGrip: (props: ICellUiResizeGripGripRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICellUiResizeGripComponents}. */
export const CellUiResizeGripComponents: ICellUiResizeGripComponents = {
    onRender: props => <div ref={props.rootRef} className={props.className}>{props.children}</div>,
    onRenderGrip: props => <div ref={props.gripRef} className={props.className} />,
};
