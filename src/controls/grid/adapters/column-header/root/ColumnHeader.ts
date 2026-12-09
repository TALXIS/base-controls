import { ColDef, Column } from "ag-grid-community";
import { EventEmitter, IEventEmitter, IColumn, IDataProvider, IRecord } from "@talxis/client-libraries";
import { IAlignment, IEventSubscriber } from "@core";
import type { ITheme } from "@theme";
import type { IColumnHeaders } from "./ColumnHeaders";
import { getColumnContext, IGridColumnContext } from "../../../runtime/columns/colDef";
import { HeaderTheme, IHeaderTheme } from "../theme/HeaderTheme";
import { IColumnHeaderAdornment, IColumnMenuSection } from "./ColumnHeaders";

export interface IColumnHeaderEvents {
    /** Whether the header's menu is to be drawn. */
    onMenuVisibilityChanged: (isOpen: boolean) => void;
}

export interface IColumnHeaderParameters {
    provider: IDataProvider;
    fluentTheme: ITheme;
    headers: IColumnHeaders;
    /** The column AG Grid is drawing. */
    column: Column;
    /** The element AG Grid draws the header in. */
    element?: HTMLElement;
}

/** The column a header is drawn for, with what the modules add to it. */
export interface IColumnHeader {
    readonly events: IEventSubscriber<IColumnHeaderEvents>;
    /** What this header is drawn in. */
    getTheme(): IHeaderTheme;
    /** Asks for the menu to open, unless nothing would be in it. */
    openMenu(): void;
    /** Asks for it to go away again. */
    closeMenu(): void;
    getColDef(): ColDef<IRecord>;
    /** The provider's column for this one, if it has one. */
    getColumn(): IColumn | undefined;
    /** What the column says its cells and its header are. */
    getContext(): IGridColumnContext;
    /** Which edge the column reads from. */
    getAlignment(): IAlignment;
    /** Whether the column asks for a value. */
    isRequired(): boolean;
    getName(): string;
    /** The header's tooltip: the name plus the adornments' titles in parentheses. */
    getTitle(): string;
    /** What the modules draw beside the name, all of them or those of one placement. */
    getAdornments(placement?: IColumnHeaderAdornment['placement']): IColumnHeaderAdornment[];
    /** Everything the modules offer for this column. */
    getMenuSections(): IColumnMenuSection[];
    /** The element AG Grid draws the header in. */
    getElement(): HTMLElement | undefined;
}

export class ColumnHeader implements IColumnHeader {
    public readonly events: IEventEmitter<IColumnHeaderEvents> = new EventEmitter<IColumnHeaderEvents>();
    private _provider: IDataProvider;
    private _headers: IColumnHeaders;
    private _column: Column;
    private _element?: HTMLElement;
    private _theme: IHeaderTheme;

    constructor(parameters: IColumnHeaderParameters) {
        this._provider = parameters.provider;
        this._headers = parameters.headers;
        this._column = parameters.column;
        this._element = parameters.element;
        this._theme = new HeaderTheme({ headers: parameters.headers, fluentTheme: parameters.fluentTheme, header: this });
    }

    public getTheme(): IHeaderTheme {
        return this._theme;
    }

    public openMenu(): void {
        if (this.getMenuSections().length === 0) {
            return;
        }
        this.events.dispatchEvent('onMenuVisibilityChanged', true);
    }

    public closeMenu(): void {
        this.events.dispatchEvent('onMenuVisibilityChanged', false);
    }

    public getColDef(): ColDef<IRecord> {
        return this._column.getColDef();
    }

    public getColumn(): IColumn | undefined {
        return this._provider.getColumnsMap()[this.getColDef().colId!];
    }

    public getContext(): IGridColumnContext {
        return getColumnContext(this.getColDef());
    }

    public getAlignment(): IAlignment {
        return this.getContext().alignment ?? 'left';
    }

    public isRequired(): boolean {
        return !!this.getContext().isRequired;
    }

    public getName(): string {
        return this.getColDef().headerName ?? '';
    }

    public getTitle(): string {
        const titles = this.getAdornments().map(adornment => adornment.title).filter(Boolean);
        return titles.length ? `${this.getName()} (${titles.join(', ')})` : this.getName();
    }

    public getAdornments(placement?: IColumnHeaderAdornment['placement']): IColumnHeaderAdornment[] {
        const adornments = this._headers.getAdornments(this);
        return placement ? adornments.filter(adornment => adornment.placement === placement) : adornments;
    }

    public getMenuSections(): IColumnMenuSection[] {
        return this._headers.getMenuSections(this);
    }

    public getElement(): HTMLElement | undefined {
        return this._element;
    }


}
