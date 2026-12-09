import { EventEmitter, IEventEmitter } from "@talxis/client-libraries";
import { Column } from "ag-grid-community";
import type { IUiCommand } from "@ui/slots";
import { ThemeBuilder } from "@theme";
import { HookRegistry, IEventSubscriber, IHookPoint } from "@core";
import type { IDataProvider } from "@talxis/client-libraries";
import type { ITheme } from "@theme";
import { ColumnHeader, IColumnHeader } from "./ColumnHeader";

/** Something a module draws in a column header beside its name. */
export interface IColumnHeaderAdornment {
    key: string;
    /** Before the name, or after it. */
    placement: 'prefix' | 'suffix';
    /** Named in parentheses in the header's tooltip. */
    title?: string;
    /** What it draws, if anything. */
    onRender?: () => JSX.Element | null;
}

/** What a module contributes to a column's menu, under a heading of its own. */
export interface IColumnMenuSection {
    key: string;
    /** What the section is called. */
    title: string;
    commands: IUiCommand[];
}

/** A hook over what a column's menu offers. */
export type GridColumnMenuSectionsHook = (sections: IColumnMenuSection[], header: IColumnHeader) => void;

/** A hook over the theme a column header is drawn in. */
export type GridColumnHeaderThemeHook = (builder: ThemeBuilder, header: IColumnHeader) => void;

/** A hook over what a column header draws. */
export type GridColumnHeaderAdornmentsHook = (adornments: IColumnHeaderAdornment[], header: IColumnHeader) => void;

export interface IColumnHeadersParameters {
    provider: IDataProvider;
    fluentTheme: ITheme;
}

/** What a column header offers and what it draws. */
export interface IColumnHeadersEvents {
    /** Every header on screen is to be drawn again. */
    onRenderRequested: () => void;
}

export interface IColumnHeadersHooks {
    /** What a column's menu offers, under a heading of its own. */
    readonly menuSections: IHookPoint<GridColumnMenuSectionsHook>;
    /** What a column header draws beside its name. */
    readonly adornments: IHookPoint<GridColumnHeaderAdornmentsHook>;
    /** The theme a column header is drawn in. */
    readonly theme: IHookPoint<GridColumnHeaderThemeHook>;
}

export interface IColumnHeaders {
    /** Draws every header on screen again, for a change their columns do not carry. */
    render(): void;
    readonly hooks: IColumnHeadersHooks;
    /** The header of one column, as the parts drawing it read it. */
    createHeader(parameters: {
        column: Column;
        element?: HTMLElement;
    }): IColumnHeader;
    readonly events: IEventSubscriber<IColumnHeadersEvents>;
    /** The sections the modules offer for a column that hold anything, in order. */
    getMenuSections(header: IColumnHeader): IColumnMenuSection[];
    /** Run by the header in question. */
    applyColumnHeaderThemeHooks(builder: ThemeBuilder, header: IColumnHeader): void;
    /** Everything the modules draw for a column, in order. */
    getAdornments(header: IColumnHeader): IColumnHeaderAdornment[];
}

export class ColumnHeaders implements IColumnHeaders {
    private _provider: IDataProvider;
    private _fluentTheme: ITheme;
    public readonly events: IEventEmitter<IColumnHeadersEvents> = new EventEmitter<IColumnHeadersEvents>();
    public readonly hooks = {
        menuSections: new HookRegistry<GridColumnMenuSectionsHook>(),
        adornments: new HookRegistry<GridColumnHeaderAdornmentsHook>(),
        theme: new HookRegistry<GridColumnHeaderThemeHook>(),
    };

    constructor(parameters: IColumnHeadersParameters) {
        this._provider = parameters.provider;
        this._fluentTheme = parameters.fluentTheme;
    }

    public createHeader(parameters: { column: Column; element?: HTMLElement }): IColumnHeader {
        return new ColumnHeader({ provider: this._provider, fluentTheme: this._fluentTheme, headers: this, ...parameters });
    }

    public render(): void {
        this.events.dispatchEvent('onRenderRequested');
    }

    public getMenuSections(header: IColumnHeader): IColumnMenuSection[] {
        const sections: IColumnMenuSection[] = [];
        this.hooks.menuSections.apply(sections, header);
        return sections.filter(section => section.commands.length > 0);
    }

    public applyColumnHeaderThemeHooks(builder: ThemeBuilder, header: IColumnHeader): void {
        this.hooks.theme.apply(builder, header);
    }

    public getAdornments(header: IColumnHeader): IColumnHeaderAdornment[] {
        const adornments: IColumnHeaderAdornment[] = [];
        this.hooks.adornments.apply(adornments, header);
        return adornments;
    }
}
