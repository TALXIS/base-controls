import type { IDatasetControlModule } from "@controls/dataset-control/runtime/interfaces";
import { Dependencies, IDependenciesParameters } from "./Dependencies";

/** The tasks' dependencies, for `TaskGrid.DatasetControl`'s `modules`. */
export interface IDependenciesModule extends IDatasetControlModule<'dependencies'> { }

/** Holds the tasks' dependencies and counts them in the Predecessors and Successors columns. */
export const createDependenciesModule = (parameters: IDependenciesParameters): IDependenciesModule => ({
    name: 'dependencies',
    onLoad: datasetControl => new Dependencies(datasetControl.modules.get('taskRuntime'), parameters),
    onDestroy: dependencies => dependencies.destroy(),
});
