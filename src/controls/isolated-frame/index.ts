import type * as IsolatedFrameNamespace from './namespace';

export * as IsolatedFrame from './namespace';
/** The parts an isolated component is drawn with; `createIsolatedComponent` builds the component itself. */
export type IIsolatedFrameNamespace = typeof IsolatedFrameNamespace;
export * from './createIsolatedComponent';
export type { IIsolatedComponentParameters, IIsolatedFrameParameters, IsolatedFrameScript } from './runtime/IsolatedFrame';
export type { IIsolatedFrameUi } from './ui';
