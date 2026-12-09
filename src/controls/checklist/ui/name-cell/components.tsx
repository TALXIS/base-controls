import { CellBox } from "./box";
/** What an item's name is handed. */
export interface INameCellRenderProps {
    /** Carries the strike-through once the item is finished. */
    className: string;
    isCompleted: boolean;
    children?: React.ReactNode;
}

/** The replaceable pieces of an item's name. */
export interface INameCellComponents {
    /** The box the name is drawn in; defaults to `Checklist.Ui.NameCell.Box`. */
    onRender: (props: INameCellRenderProps) => JSX.Element | null;
}

/** The defaults for {@link INameCellComponents}. */
export const NameCellComponents: INameCellComponents = {
    onRender: props => <CellBox {...props} />,
};
