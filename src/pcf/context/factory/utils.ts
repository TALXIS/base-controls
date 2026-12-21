export function notImplemented(name: string): never {
    throw new Error(`[createPcfContext] ${name} is not implemented.`);
}
