import type * as DependenciesNamespaceModule from './namespace';

export * from './createDependenciesModule';
export * from './labels';
export * from './constants';
/** What the dependencies module draws, as adapters and as plain UI. */
export type IDependenciesNamespace = typeof DependenciesNamespaceModule;
export type { IDependenciesUi } from './ui';
export * from './memory';
export * from './dataverse';
export * from './talxis';
export type { IDependencies, IDependenciesComponents, IDependenciesEvents, IDependenciesParameters, ITaskDependency, ITaskDependencyData, TaskDependencyCreate, TaskDependencyRefusal, IDependenciesStore, TaskDependencyType } from './Dependencies';
