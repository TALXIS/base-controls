import { useMemo } from "react";
import { IFormatting } from "@talxis/client-libraries";
import { IPcfContext } from "../interfaces";
import { PcfContext } from "./context";
import { createPcfFormatting } from "./factory/createPcfContext";

export interface IPcfHostContextProviderProps {
    context: ComponentFramework.Context<any, any>;
    children?: React.ReactNode;
}

/** Provides the host's PCF context with this library's formatting, reusing one the host already has. */
export const PcfHostContextProvider = (props: IPcfHostContextProviderProps) => {
    const hostUserSettings = props.context.userSettings as ComponentFramework.UserSettings & { formatInfoCultureName?: string };
    const lcid = hostUserSettings.languageId;
    const formatInfoCultureName = hostUserSettings.formatInfoCultureName;
    const hostFormatting = isLibraryFormatting(props.context.formatting) ? props.context.formatting : undefined;
    const formatting = useMemo(() => hostFormatting ?? createPcfFormatting({ lcid, formatInfoCultureName }), [hostFormatting, lcid, formatInfoCultureName]);
    //rebuilt each render: PCF updates its context in place
    const context = extendHostContext(props.context, formatting);
    return <PcfContext.Provider value={context}>{props.children}</PcfContext.Provider>;
};

const extendHostContext = (context: ComponentFramework.Context<any, any>, formatting: IFormatting): IPcfContext => ({
    ...context,
    formatting,
    //inherits the host's user settings, so they stay untouched
    userSettings: Object.create(context.userSettings, {
        numberFormattingInfo: { value: formatting.numberFormattingInfo, enumerable: true, writable: true },
        dateFormattingInfo: { value: formatting.dateFormattingInfo, enumerable: true, writable: true },
    }),
});

const isLibraryFormatting = (formatting: ComponentFramework.Formatting): formatting is IFormatting => 'parser' in formatting;
