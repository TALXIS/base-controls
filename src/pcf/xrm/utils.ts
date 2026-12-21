export function notImplemented(name: string): never {
    throw new Error(`[createXrm] ${name} is not implemented.`);
}
