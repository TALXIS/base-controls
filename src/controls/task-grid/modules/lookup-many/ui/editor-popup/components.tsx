/** What the popup is handed. */
export interface IEditorPopupRenderProps {
    className: string;
    /** What the popup is sized and moved by. */
    rootRef: React.RefObject<HTMLDivElement>;
    children?: React.ReactNode;
}

/** The replaceable pieces of {@link LookupManyEditorPopup}. */
export interface IEditorPopupComponents {
    onRender: (props: IEditorPopupRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IEditorPopupComponents}. */
export const EditorPopupComponents: IEditorPopupComponents = {
    onRender: props => <div ref={props.rootRef} className={props.className}>{props.children}</div>,
};
