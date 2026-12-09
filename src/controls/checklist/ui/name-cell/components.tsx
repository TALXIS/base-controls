/** What an item's name is handed. */
export interface IChecklistUiNameCellRenderProps {
    /** Carries the strike-through once the item is finished. */
    className: string;
    isCompleted: boolean;
    children?: React.ReactNode;
}

/** The replaceable pieces of an item's name. */
export interface IChecklistUiNameCellComponents {
    /** The box the name is drawn in. */
    onRender: (props: IChecklistUiNameCellRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IChecklistUiNameCellComponents}. */
export const ChecklistUiNameCellComponents: IChecklistUiNameCellComponents = {
    onRender: props => <div className={props.className}>{props.children}</div>,
};
