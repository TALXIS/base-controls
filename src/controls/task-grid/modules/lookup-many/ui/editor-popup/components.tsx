/** What the popup is handed. */
export interface ILookupManyUiEditorPopupRenderProps {
    className: string;
    /** What the popup is sized and moved by. */
    rootRef: React.RefObject<HTMLDivElement>;
    children?: React.ReactNode;
}

/** The replaceable pieces of {@link LookupManyEditorPopup}. */
export interface ILookupManyUiEditorPopupComponents {
    onRender: (props: ILookupManyUiEditorPopupRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ILookupManyUiEditorPopupComponents}. */
export const LookupManyUiEditorPopupComponents: ILookupManyUiEditorPopupComponents = {
    onRender: props => <div ref={props.rootRef} className={props.className}>{props.children}</div>,
};
