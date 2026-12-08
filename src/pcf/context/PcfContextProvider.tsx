import { useMemo } from "react";
import { installXrm } from "../xrm";
import { PcfContext } from "./context";
import { createPcfContext, IPcfContextUserSettingsParameters } from "./factory/createPcfContext";

export interface IPcfContextProviderProps {
    /** English when left out. */
    userSettings?: IPcfContextUserSettingsParameters;
    children?: React.ReactNode;
}

/** Provides a new PCF context built from the user settings. */
export const PcfContextProvider = (props: IPcfContextProviderProps) => {
    const lcid = props.userSettings?.lcid;
    const formatInfoCultureName = props.userSettings?.formatInfoCultureName;
    const context = useMemo(() => {
        const userSettings = { lcid, formatInfoCultureName };
        return createPcfContext({ userSettings, xrm: installXrm(userSettings) });
    }, [lcid, formatInfoCultureName]);
    return <PcfContext.Provider value={context}>{props.children}</PcfContext.Provider>;
};
