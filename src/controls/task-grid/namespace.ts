import { TaskGridRoot } from './TaskGrid';
import { TaskDatasetControl } from './adapters/dataset-control';
import { TreeCell } from './adapters/tree-cell';
import { ExpansionHeader } from './adapters/expansion-header';
import { TaskCommandsCell } from './adapters/task-commands-cell';
import { PercentCompleteCell } from './adapters/percent-complete-cell';
import { DependenciesNamespace } from './modules/dependencies/namespace';
import { TaskChecklistNamespace } from './modules/task-checklist/namespace';
import { LookupManyNamespace } from './modules/lookup-many/namespace';
import { TemplatesNamespace } from './modules/templates/namespace';
import { TaskGridUi } from './ui';

/** The tasks of a `TaskGrid.DatasetControl`, drawn as a tree in its body. */
export const TaskGrid = Object.assign(TaskGridRoot, {
    /** A `DatasetControl` of tasks, with the parts the task grid adds to it. */
    DatasetControl: TaskDatasetControl,
    /** The subject cell, indented by its level with the chevron that opens the task. */
    TreeCell,
    /** Expands or collapses the tasks a level at a time. */
    ExpansionHeader,
    /** The cell of a task's row commands, the first spanning the cell and the rest in its menu. */
    TaskCommandsCell,
    /** The percent complete cell, a progress bar edited as a number. */
    PercentCompleteCell,
    /** The cells of the dependencies module. */
    Dependencies: DependenciesNamespace,
    /** The cells of the task checklist module. */
    TaskChecklist: TaskChecklistNamespace,
    /** The cells, header and filter of the lookup-many module. */
    LookupMany: LookupManyNamespace,
    /** The selectors of the templates module. */
    Templates: TemplatesNamespace,
    /** The task grid's parts as plain UI, with no runtime behind them. */
    Ui: TaskGridUi,
});

/** The parts of the task grid, attached to the task grid itself. */
export type ITaskGridParts = Omit<typeof TaskGrid, keyof typeof TaskGridRoot>;

/** The tasks of a `TaskGrid.DatasetControl`, with the parts they are drawn from. */
export type ITaskGridNamespace = typeof TaskGrid;
