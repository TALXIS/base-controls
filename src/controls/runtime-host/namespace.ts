import { RuntimeHostRoot } from './RuntimeHost';
import { LoadingOverlay } from './adapters/loading-overlay';
import { ExecuteError } from './adapters/execute-error';
import { NotificationBar } from './adapters/notification-bar';
import { RuntimeHostUi } from './ui';

/** One runtime per mount: creates it, drives its lifecycle, shows a failed init with a retry, and makes a new one on remount. */
export const RuntimeHost = Object.assign(RuntimeHostRoot, {
    /** Covers the runtime's box while its loading is shown. */
    LoadingOverlay,
    /** Keeps the failures of `execute` until they are dismissed. */
    ExecuteError,
    /** Provides the runtime's `notifications` part and draws its messages. */
    NotificationBar,
    /** The host as plain UI, with no runtime behind it. */
    Ui: RuntimeHostUi,
});

/** The parts of the runtime host, attached to the host itself. */
export type IRuntimeHostParts = Omit<typeof RuntimeHost, keyof typeof RuntimeHostRoot>;

/** One runtime per mount, with its parts. */
export type IRuntimeHostNamespace = typeof RuntimeHost;
