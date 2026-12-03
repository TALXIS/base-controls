import React, { useMemo, useReducer } from "react";
import type { IDataProvider, IDataProviderEventListeners } from "@talxis/client-libraries";
import { useEventEmitter } from "@core";
import type { IDatasetControl } from "../../runtime";

export const DatasetControlContext = React.createContext<IDatasetControl | null>(null);

DatasetControlContext.displayName = "DatasetControlContext";

/** The `DatasetControl` the component is inside of, typed by its views' data; throws outside one. */
export const useDatasetControl = <TData = unknown>(): IDatasetControl<TData> => {
    const datasetControl = React.useContext(DatasetControlContext);
    if (!datasetControl) {
        throw new Error('This component must be rendered inside a DatasetControl.');
    }
    return datasetControl as IDatasetControl<TData>;
};

/** The provider of the `DatasetControl` the component is inside of; throws outside one. */
export const useDataProvider = (): IDataProvider => {
    return useDatasetControl().provider;
};

/**
 * The provider of the `DatasetControl` around, drawing the component again on each of `events`.
 * @param events Read once, at mount.
 */
export const useDataProviderEvents = (events: (keyof IDataProviderEventListeners)[]): IDataProvider => {
    const provider = useDataProvider();
    const [, rerender] = useReducer((version: number) => version + 1, 0);
    //useEventEmitter subscribes again whenever the array changes identity
    const subscribedEvents = useMemo(() => events, []);
    useEventEmitter<IDataProviderEventListeners>(provider, subscribedEvents, rerender as IDataProviderEventListeners[keyof IDataProviderEventListeners]);
    return provider;
};
