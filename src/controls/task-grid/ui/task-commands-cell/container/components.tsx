import type { ComponentProps } from "react";
import type { Grid } from "@controls/grid";

/** The replaceable pieces of the element a task's row commands are drawn in. */
export type ICellContainerComponents = Pick<Required<NonNullable<ComponentProps<typeof Grid.Ui.Cell.Commands>['components']>>, 'onRender'>;

/** The defaults for {@link ICellContainerComponents}. */
export const CellContainerComponents: ICellContainerComponents = {
    onRender: props => <div {...props} />,
};
