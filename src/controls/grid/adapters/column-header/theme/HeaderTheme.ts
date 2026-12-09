import { createThemeBuilder, ITheme } from "@theme";
import { IGridServiceRegistry } from "../../../runtime";
import { IColumnHeader } from "../root/ColumnHeader";

export interface IHeaderThemeParameters {
    services: IGridServiceRegistry;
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
    private _services: IGridServiceRegistry;
    private _header: IColumnHeader;
    private _seed?: ITheme;

    constructor(parameters: IHeaderThemeParameters) {
        this._services = parameters.services;
        this._header = parameters.header;
    }

    public setSeed(seed: ITheme | undefined): void {
        this._seed = seed;
    }

    public get(): ITheme {
        const builder = createThemeBuilder({ theme: this._seed ?? this._gridTheme });
        this._headers.applyColumnHeaderThemeHooks(builder, this._header);
        return builder.getTheme();
    }

    private get _gridTheme(): ITheme {
        return this._services.get('theme');
    }

    private get _headers() {
        return this._services.get('columns').headers;
    }
}
