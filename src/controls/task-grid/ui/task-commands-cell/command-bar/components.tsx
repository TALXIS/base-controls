import type { ComponentProps } from "react";
import { Grid } from "@controls/grid";

/** The replaceable pieces of a task's row commands bar. */
export type ICommandBarComponents = Pick<Required<NonNullable<ComponentProps<typeof Grid.Ui.Cell.Commands>['components']>>, 'onRenderCommandBar'>;

/** The defaults for {@link ICommandBarComponents}. */
export const CommandBarComponents: ICommandBarComponents = {
    onRenderCommandBar: props => <Grid.Ui.Cell.Commands.CommandBar {...props} />,
};
