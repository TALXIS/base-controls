import type * as LinksNamespaceModule from './namespace';

export * from './createLinksModule';
export * from './labels';
/** The parts a dependency tooltip is composed of; the module draws them for the hovered line. */
export type ILinksParts = Omit<typeof LinksNamespaceModule, 'Root'>;
/** Finds the dependency line under the pointer and draws its tooltip, with the parts it is composed of. */
export type ILinksNamespace = typeof LinksNamespaceModule;
export type { ILinksUi } from './ui';
export { useLinkTooltip } from './adapters/surface/context';
export type { ILinkTooltipContext } from './adapters/surface/context';
export type { ILinks, ILinksParameters, ILinksComponents, ILinkTooltipComponents } from './Links';
