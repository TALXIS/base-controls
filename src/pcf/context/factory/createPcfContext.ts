import { Client, createFormatting, getLocaleFromLanguageId, IFormatting } from "@talxis/client-libraries";
import { IPcfContext } from "../../interfaces";
import { createXrm } from "../../xrm";
import { IUserSettingsParameters, UserSettings } from "../../xrm/UserSettings";
import { Device } from "./Device";
import { FactoryApi } from "./FactoryApi";
import { Mode } from "./Mode";
import { Resources } from "./Resources";

export type IPcfContextUserSettingsParameters = IUserSettingsParameters;

export interface IPcfContextParameters {
    /** English when left out. */
    userSettings?: IPcfContextUserSettingsParameters;
    /** Supplies `webAPI`, `navigation` and `utils`; a new stand-in when left out. */
    xrm?: Xrm.XrmStatic;
}

/** A new PCF context with stand-ins for every surface. */
export const createPcfContext = (parameters: IPcfContextParameters = {}): IPcfContext => {
    const formatting = createPcfFormatting(parameters.userSettings);
    const xrm = parameters.xrm ?? createXrm({ userSettings: parameters.userSettings });
    const userSettings = new UserSettings(parameters.userSettings);
    userSettings.numberFormattingInfo = formatting.numberFormattingInfo;
    userSettings.dateFormattingInfo = formatting.dateFormattingInfo;
    return {
        formatting,
        userSettings: userSettings as any,
        client: new Client(),
        mode: new Mode(),
        webAPI: xrm.WebApi as any,
        navigation: xrm.Navigation as any,
        utils: xrm.Utility as any,
        device: new Device(),
        resources: new Resources(),
        factory: new FactoryApi(),
        events: {},
        parameters: {},
        updatedProperties: [],
    };
};

/** A formatting for the culture, English when it is left out. */
export const createPcfFormatting = (userSettings: IPcfContextUserSettingsParameters = {}): IFormatting => createFormatting({
    formatInfoCultureName: userSettings.formatInfoCultureName ?? 'en-US',
    locale: getLocaleFromLanguageId(userSettings.lcid ?? 1033),
});
