import type * as TemplatesNamespaceModule from './namespace';

export * from './createTemplatesModule';
export * from './labels';
/** What the templates module draws, as adapters and as plain UI. */
export type ITemplatesNamespace = typeof TemplatesNamespaceModule;
export * from './memory';
export type { ITemplatesUi } from './ui';
export type { ITemplate, ITemplates, ITemplatesComponents, ITemplatesStore, ITemplatesParameters, ITemplateTasksCreateParameters } from './Templates';
