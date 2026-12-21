/** What a tree cell's indent is handed. */
export interface ICellIndentRenderProps {
    className: string;
    /** How deep in the tree the task is. */
    level: number;
    /** Whether the chevron follows the indent. */
    hasToggle: boolean;
}

/** The replaceable pieces of a tree cell's indent. */
export interface ICellIndentComponents {
    onRender: (props: ICellIndentRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICellIndentComponents}. */
export const CellIndentComponents: ICellIndentComponents = {
    onRender: props => <div className={props.className} />,
};
