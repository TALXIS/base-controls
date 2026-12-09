import { Container } from './container';
import { ErrorDialog } from './error-dialog';
import { MountError } from './mount-error';

export type { IRuntimeExecuteFailure } from './error-dialog';

export const RuntimeHostUi = {
    /** The box a runtime is drawn in, which its loading overlay covers. */
    Container,
    /** The platform's error dialog for the failures of `execute`. */
    ErrorDialog,
    /** The failure drawn in place of the runtime. */
    MountError,
};

/** The runtime host as plain UI, with no runtime behind it. */
export type IRuntimeHostUi = typeof RuntimeHostUi;
