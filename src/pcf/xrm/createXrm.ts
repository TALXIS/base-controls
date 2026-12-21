import { GlobalContext } from "./GlobalContext";
import { Navigation } from "./Navigation";
import { IUserSettingsParameters } from "./UserSettings";
import { Utility } from "./Utility";
import { WebApi } from "./WebApi";

export interface ICreateXrmParameters {
    userSettings?: IUserSettingsParameters;
}

/** A new stand-in Xrm whose calls throw as not implemented. */
export const createXrm = (parameters: ICreateXrmParameters = {}): Xrm.XrmStatic => ({
    Utility: new Utility(new GlobalContext({ userSettings: parameters.userSettings }) as any),
    Navigation: new Navigation(),
    WebApi: new WebApi(),
} as any);

/** The page's Xrm, or a new stand-in set as `window.Xrm` when the page has none. */
export const installXrm = (userSettings?: IUserSettingsParameters): Xrm.XrmStatic => {
    window.Xrm ??= createXrm({ userSettings });
    return window.Xrm;
};
