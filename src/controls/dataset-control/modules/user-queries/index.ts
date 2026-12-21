import type * as UserQueriesNamespaceModule from './namespace';

export * as UserQueriesNamespace from './namespace';
/** The parts of the user queries, attached to their Manage views panel. */
export type IUserQueriesParts = Omit<typeof UserQueriesNamespaceModule, 'Root'>;
/** The Manage views panel the module's command opens, with its parts. */
export type IUserQueriesNamespace = typeof UserQueriesNamespaceModule;
export type { IUserQueriesProps, IUserQueriesComponents } from './UserQueriesRoot';
export type { IUserQueriesUi } from './ui';
export * from './createUserQueriesModule';
export * from './labels';
export * from './talxis';
export * from './local-storage';
export * from './dataverse';
export { USER_QUERIES_GROUP } from './UserQueries';
export type { IUserQueriesModule, IUserQueriesStore, IUserQueryListItem, IUserQueryColumn, IUserQueryView, IUserQuerySavedValueMap } from './interfaces';
export type { UserQueries, IUserQueriesCommands } from './UserQueries';
