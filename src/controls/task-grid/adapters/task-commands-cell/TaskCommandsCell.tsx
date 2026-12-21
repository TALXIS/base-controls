import type { ComponentProps } from "react";
import { Grid } from "@controls/grid";
import type { ITaskCommandsCellComponents } from "./components";
import { TaskGridUi } from "../../ui";

/** Props for {@link TaskCommandsCell}. */
export interface ITaskCommandsCellProps extends ComponentProps<typeof Grid.Cell.EmptyRenderer> { }

/** The cell of a task's row commands, the first spanning the cell and the rest in its menu. */
export const TaskCommandsCell = (props: ITaskCommandsCellProps) => {
    const components: ITaskCommandsCellComponents = props.components ?? {};
    return <Grid.Cell.EmptyRenderer {...props} components={{
        ...components,
        commands: {
            onRender: containerProps => <TaskGridUi.TaskCommandsCell.Container {...containerProps} components={components.commands} />,
            onRenderCommandBar: commandBarProps => <TaskGridUi.TaskCommandsCell.CommandBar {...commandBarProps} components={components.commands} />,
        },
    }} />;
};
