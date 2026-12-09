import { useContext, useEffect, useState } from "react";
import { IGridDeferredService, IGridServiceMap, IGridServiceRegistry } from "./runtime";
import type { IGrid } from "./runtime/grid";
import { GridContext } from "./context";

/** The running grid, inside anything the grid draws. */
export const useGrid = (): IGrid => useContext(GridContext);

/** The grid's services, typed with a module's own map to reach what that module adds. */
export const useGridServices = <TServices extends IGridServiceMap = IGridServiceMap>(): IGridServiceRegistry<TServices> => {
    return useGrid().services as unknown as IGridServiceRegistry<TServices>;
};

/** Reads one of the grid's services by name, inside anything the grid draws. */
export const useGridService = <TKey extends keyof IGridServiceMap>(key: TKey):
    TKey extends IGridDeferredService ? IGridServiceMap[TKey] | undefined : IGridServiceMap[TKey] => {
    const services = useGrid().services;
    const [service, setService] = useState(() => services.find(key));

    useEffect(() => {
        if (service !== undefined) {
            return;
        }
        return services.observe(key, setService);
    }, []);

    //the conditional return type is the caller's contract
    return service as any;
};
