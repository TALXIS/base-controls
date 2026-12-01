import React, { useContext, useMemo } from "react";
import { LabelsService } from "./LabelsService";
import type { Labels } from "./types";

export const LabelsContext = React.createContext(new LabelsService());

export type ILabelsProviderProps = ({
    /** Anything left out keeps the outer provider's string or its default. */
    labels: Labels;
    service?: never;
} | {
    /** Used as given, in place of the outer provider's. */
    service: LabelsService;
    labels?: never;
}) & {
    children: React.ReactNode;
};

/** Provides the strings of every component and control runtime mounted below it. */
export const LabelsProvider = (props: ILabelsProviderProps) => {
    const { service, labels } = props;
    const parent = useContext(LabelsContext);
    const labelsService = useMemo(() => service ?? parent.merge(labels ?? {}), [service, parent, labels]);
    return <LabelsContext.Provider value={labelsService}>{props.children}</LabelsContext.Provider>;
};
