import { createThemeBuilder, ITheme } from "@theme";
import type { IColumnHeaders } from "../root/ColumnHeaders";
import { IColumnHeader } from "../root/ColumnHeader";

export interface IHeaderThemeParameters {
    headers: IColumnHeaders;
    fluentTheme: ITheme;
    /** The header this is the theme of. */
    header: IColumnHeader;
}

/** The theme a column header and everything drawn in it takes. */
export interface IHeaderTheme {
    /** Sets the theme the header's theme is worked out from in place of the grid's. */
    setSeed(seed: ITheme | undefined): void;
    get(): ITheme;
}

export class HeaderTheme implements IHeaderTheme {
    private _headers: IColumnHeaders;
    private _fluentTheme: ITheme;
    private _header: IColumnHeader;
    private _seed?: ITheme;

    constructor(parameters: IHeaderThemeParameters) {
        this._headers = parameters.headers;
        this._fluentTheme = parameters.fluentTheme;
        this._header = parameters.header;
    }

    public setSeed(seed: ITheme | undefined): void {
        this._seed = seed;
    }

    public get(): ITheme {
        const builder = createThemeBuilder({ theme: this._seed ?? this._fluentTheme });
        this._headers.applyColumnHeaderThemeHooks(builder, this._header);
        return builder.getTheme();
    }
}
