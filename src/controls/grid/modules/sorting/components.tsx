import { Icon } from "@fluentui/react";

/** What the sort icon is handed. */
export interface IGridSortingIconRenderProps {
    descending: boolean;
}

/** The replaceable pieces of the icon a sorted column shows in its header. */
export interface IGridSortingIconComponents {
    onRenderIcon: (props: IGridSortingIconRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IGridSortingIconComponents}. */
export const GridSortingIconComponents: IGridSortingIconComponents = {
    onRenderIcon: props => <Icon iconName={props.descending ? 'SortDown' : 'SortUp'} />,
};

/** The replaceable parts of what sorting draws, by the piece they belong to. */
export interface IGridSortingComponents {
    /** What a sorted column shows in its header. */
    sortIcon?: Partial<IGridSortingIconComponents>;
}
