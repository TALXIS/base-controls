import { Cell } from './adapters/cell';
import { DependenciesUi } from './ui';

export const DependenciesNamespace = {
    /** A dependencies cell counting the tasks this one waits on or that wait on it. */
    Cell,
    /** The dependencies module's parts as plain UI, with no runtime behind them. */
    Ui: DependenciesUi,
};

/** What the dependencies module draws, as adapters and as plain UI. */
export type IDependenciesNamespace = typeof DependenciesNamespace;
