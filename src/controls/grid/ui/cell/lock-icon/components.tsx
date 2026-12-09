import { LockGlyph } from "./icon";

/** What the lock is handed. */
export interface ILockIconRenderProps {
    className: string;
    /** Why the value cannot be changed. */
    message?: string;
}

/** The replaceable pieces of what says a cell's value cannot be changed. */
export interface ILockIconComponents {
    /** The icon carrying the message; defaults to `Grid.Ui.Cell.LockIcon.Icon`. */
    onRender: (props: ILockIconRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ILockIconComponents}. */
export const LockIconComponents: ILockIconComponents = {
    onRender: props => <LockGlyph {...props} />,
};
