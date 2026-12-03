import { useContext, useEffect, useState } from "react";
import { IGridDeferredService, IGridServiceMap, IGridServiceRegistry } from "./runtime";
import { GridServicesContext } from "./context";

/** The grid's services, typed with a module's own map to reach what that module adds. */
export const useGridServices = <TServices extends IGridServiceMap = IGridServiceMap>(): IGridServiceRegistry<TServices> => {
    return useContext(GridServicesContext) as unknown as IGridServiceRegistry<TServices>;
};

/** Reads one of the grid's services by name, inside anything the grid draws. */
export const useGridService = <TKey extends keyof IGridServiceMap>(key: TKey):
    TKey extends IGridDeferredService ? IGridServiceMap[TKey] | undefined : IGridServiceMap[TKey] => {
    const services = useContext(GridServicesContext);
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
