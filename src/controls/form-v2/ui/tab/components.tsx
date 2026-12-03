/** What a tab's box is handed. */
export interface IFormV2UiTabRenderProps {
    className: string;
    /** The grid of columns, worked out from the box's width. */
    style: React.CSSProperties;
    /** The box the columns are measured against. */
    rootRef: React.RefObject<HTMLDivElement>;
    name: string;
    children?: React.ReactNode;
}

/** The replaceable pieces of a tab. */
export interface IFormV2UiTabComponents {
    /** The tab's box, laying its columns out in a grid. */
    onRender: (props: IFormV2UiTabRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IFormV2UiTabComponents}. */
export const FormV2UiTabComponents: IFormV2UiTabComponents = {
    onRender: props => <div ref={props.rootRef} className={props.className} style={props.style} data-id={`tab-${props.name}`}>{props.children}</div>,
};
