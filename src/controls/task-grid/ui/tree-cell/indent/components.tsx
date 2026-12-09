/** What a tree cell's indent is handed. */
export interface ITaskGridUiTreeCellIndentRenderProps {
    className: string;
    /** How deep in the tree the task is. */
    level: number;
    /** Whether the chevron follows the indent. */
    hasToggle: boolean;
}

/** The replaceable pieces of a tree cell's indent. */
export interface ITaskGridUiTreeCellIndentComponents {
    onRender: (props: ITaskGridUiTreeCellIndentRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ITaskGridUiTreeCellIndentComponents}. */
export const TaskGridUiTreeCellIndentComponents: ITaskGridUiTreeCellIndentComponents = {
    onRender: props => <div className={props.className} />,
};
