import { DateFormattingInfo, getLocaleFromLanguageId, NumberFormattingInfo } from "@talxis/client-libraries";

export interface IUserSettingsParameters {
    lcid?: number;
    formatInfoCultureName?: string;
}

export interface IXrmUserSettings extends Xrm.UserSettings {
    formatInfoCultureName?: string;
}

export class UserSettings implements IXrmUserSettings {
    public defaultDashboardId: string;
    public isGuidedHelpEnabled: boolean;
    public isHighContrastEnabled: boolean;
    public isRTL: boolean;
    public languageId: number;
    public roles: Xrm.Collection.ItemCollection<Xrm.LookupValue>;
    public securityRolePrivileges: string[];
    public securityRoles: string[];
    public transactionCurrency: Xrm.LookupValue;
    public transactionCurrencyId: string;
    public userId: string;
    public userName: string;
    public formatInfoCultureName?: string;
    private _dateFormattingInfo: any;
    private _numberFormattingInfo: any;

    constructor(parameters: IUserSettingsParameters = {}) {
        this.defaultDashboardId = "";
        this.isGuidedHelpEnabled = false;
        this.isHighContrastEnabled = false;
        this.isRTL = false;
        this.languageId = parameters.lcid ?? 1033;
        this.securityRolePrivileges = [];
        this.securityRoles = [];
        this.transactionCurrency = {
            id: "",
            entityType: "",
            name: "",
        };
        this.transactionCurrencyId = "";
        this.userId = "";
        this.userName = "";
        this.formatInfoCultureName = parameters.formatInfoCultureName ?? "en-US";
        this.roles = {
            get: () => [] as any,
            getLength: () => 0,
            forEach: () => undefined,
        } as any;
    }

    //built on first read: the infos make dozens of Intl calls
    public get dateFormattingInfo(): any {
        this._dateFormattingInfo ??= new DateFormattingInfo({ formatInfoCultureName: this.formatInfoCultureName ?? 'en-US', locale: getLocaleFromLanguageId(this.languageId) });
        return this._dateFormattingInfo;
    }
    public set dateFormattingInfo(value: any) {
        this._dateFormattingInfo = value;
    }

    public get numberFormattingInfo(): any {
        this._numberFormattingInfo ??= new NumberFormattingInfo({ locale: this.formatInfoCultureName ?? 'en-US' });
        return this._numberFormattingInfo;
    }
    public set numberFormattingInfo(value: any) {
        this._numberFormattingInfo = value;
    }

    public getTimeZoneOffsetMinutes(): number {
        return 0;
    }
}
