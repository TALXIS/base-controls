import type * as RuntimeHostNamespace from './namespace';

export * as RuntimeHost from './namespace';
/** The parts of the runtime host, attached to the host itself. */
export type IRuntimeHostParts = Omit<typeof RuntimeHostNamespace, 'Root'>;
/** One runtime per mount, with its parts. */
export type IRuntimeHostNamespace = typeof RuntimeHostNamespace;
export type { IHostedRuntime, IRuntimeHostProps, IRuntimeHostComponents, IRuntimeMountErrorRenderProps, IRuntimeMountErrorComponents } from './RuntimeHost';
export * from './adapters/root';
export type { IRuntimeHostUi, IRuntimeExecuteFailure } from './ui';
