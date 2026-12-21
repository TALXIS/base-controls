import type * as RuntimeHostUiNamespace from './namespace';

export * as RuntimeHostUi from './namespace';
export type { IRuntimeExecuteFailure } from './error-dialog';

/** The runtime host as plain UI, with no runtime behind it. */
export type IRuntimeHostUi = typeof RuntimeHostUiNamespace;
