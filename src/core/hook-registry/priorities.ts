/** Where built-in hooks run: below `0`, so a consumer's hook runs after every one of them. */
export const HOOK_PRIORITY = {
    /** A runtime's own parts hooking into each other. */
    core: -3000,
    /** A widget's own modules. */
    module: -2000,
    /** A widget built on another one hooking into it. */
    extension: -1000,
} as const;
