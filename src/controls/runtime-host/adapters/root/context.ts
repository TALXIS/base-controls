import { createContext, useContext, useEffect, useMemo } from "react";
import type { IRuntime, IServiceRegistry, RuntimeStatus } from "@core";

export const RuntimeContext = createContext<IRuntime | null>(null);

export const RuntimeStatusContext = createContext<RuntimeStatus | null>(null);

/** The runtime of the nearest `RuntimeHost`; for the control's own mount component only, as hosts nest. */
export const useRuntime = <TRuntime extends IRuntime>(): TRuntime => {
    //read only to re-render the caller when the status changes
    useContext(RuntimeStatusContext);
    const runtime = useContext(RuntimeContext);
    if (!runtime) {
        throw new Error('useRuntime needs a RuntimeHost above it.');
    }
    return runtime as TRuntime;
};

interface IPartsOwner<TMap extends object> {
    readonly parts: IServiceRegistry<TMap>;
}

/** Creates a part once and provides it on `owner` while the calling component is mounted. */
export const useProvidePart = <TMap extends object, TName extends keyof TMap, TPart extends TMap[TName]>(owner: IPartsOwner<TMap>, name: TName, create: () => TPart): TPart => {
    //provided as it is made: a part can be read before the first effect
    const [part, removePart] = useMemo(() => {
        const created = create();
        return [created, owner.parts.provide(name, created)] as const;
    }, []);
    //a replacing part provides itself before this one unmounts, and the remover leaves it be
    useEffect(() => () => removePart(), []);
    return part;
};
