import { Count } from './count';

export const DependenciesUi = {
    /** How many dependencies a task has in one direction, with the `Icon`, `Arrow` and `Count` its slots draw. */
    Count,
};

/** What the dependencies module draws, with no runtime behind it. */
export type IDependenciesUi = typeof DependenciesUi;
