import { ControlSettings } from './dataset-control/settings';
import { CellIndent } from './tree-cell/indent';
import { CellProgress } from './percent-complete-cell/progress';
import { CellContainer } from './task-commands-cell/container';
import { CommandBar } from './task-commands-cell/command-bar';

export const TaskGridUi = {
    /** What the task grid adds to its `DatasetControl`. */
    DatasetControl: {
        /** A button opening a menu of toggles, with the `Button` its slot draws. */
        Settings: ControlSettings,
    },
    /** What the subject cell draws besides the grid's own cell parts. */
    TreeCell: {
        /** The room before a task's subject that shows how deep in the tree it is. */
        Indent: CellIndent,
    },
    /** What the percent complete cell draws while it is not edited. */
    PercentCompleteCell: {
        /** A bar filled to the value, with the `Bar` its slot draws. */
        Progress: CellProgress,
    },
    /** What a task's row commands cell draws. */
    TaskCommandsCell: {
        /** The element the commands are drawn in, spanning the cell. */
        Container: CellContainer,
        /** The first command on the bar and the others in its menu. */
        CommandBar,
    },
};

/** The task grid's parts as plain UI, with no runtime behind them. */
export type ITaskGridUi = typeof TaskGridUi;
