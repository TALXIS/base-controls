import { GripHandle } from "./grip";
import { GripBox } from "./box";
/** What the box a row is resized from is handed. */
export interface IResizeGripRenderProps {
    className: string;
    /** Measured as the drag starts. */
    rootRef: React.RefObject<HTMLDivElement>;
    children?: React.ReactNode;
}

/** What the grip is handed. */
export interface IGripHandleRenderProps {
    className: string;
    /** Listened on for the drag. */
    gripRef: React.RefObject<HTMLDivElement>;
}

/** The replaceable pieces of what a row is dragged taller by. */
export interface IResizeGripComponents {
    /** The content and the grip's box; defaults to `Grid.Ui.Cell.ResizeGrip.Box`. */
    onRender: (props: IResizeGripRenderProps) => JSX.Element | null;
    /** What the drag is started from; defaults to `Grid.Ui.Cell.ResizeGrip.Grip`. */
    onRenderGrip: (props: IGripHandleRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IResizeGripComponents}. */
export const ResizeGripComponents: IResizeGripComponents = {
    onRender: props => <GripBox {...props} />,
    onRenderGrip: props => <GripHandle {...props} />,
};
