import { EventEmitter, IEventEmitter } from "@talxis/client-libraries";
import { Column } from "ag-grid-community";
import type { IUiCommand } from "@ui/slots";
import { ThemeBuilder } from "@theme";
import { HookRegistry, IEventSubscriber, IHookPoint } from "@core";
import { IGridServiceRegistryInternal } from "..";
import { GridColumnHeader, IGridColumnHeader } from "./GridColumnHeader";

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
export type GridColumnMenuSectionsHook = (sections: IColumnMenuSection[], header: IGridColumnHeader) => void;

/** A hook over the theme a column header is drawn in. */
export type GridColumnHeaderThemeHook = (builder: ThemeBuilder, header: IGridColumnHeader) => void;

/** A hook over what a column header draws. */
export type GridColumnHeaderAdornmentsHook = (adornments: IColumnHeaderAdornment[], header: IGridColumnHeader) => void;

export interface IGridColumnHeadersParameters {
    services: IGridServiceRegistryInternal;
}

/** What a column header offers and what it draws. */
export interface IGridColumnHeadersEvents {
    /** Every header on screen is to be drawn again. */
    onRenderRequested: () => void;
}

export interface IGridColumnHeadersHooks {
    /** What a column's menu offers, under a heading of its own. */
    readonly menuSections: IHookPoint<GridColumnMenuSectionsHook>;
    /** What a column header draws beside its name. */
    readonly adornments: IHookPoint<GridColumnHeaderAdornmentsHook>;
    /** The theme a column header is drawn in. */
    readonly theme: IHookPoint<GridColumnHeaderThemeHook>;
}

export interface IGridColumnHeaders {
    /** Draws every header on screen again, for a change their columns do not carry. */
    render(): void;
    readonly hooks: IGridColumnHeadersHooks;
}

/** What the grid's own parts read of it. */
export interface IGridColumnHeadersInternal extends IGridColumnHeaders {
    /** The header of one column, as the parts drawing it read it. */
    createHeader(parameters: {
        column: Column;
        element?: HTMLElement;
    }): IGridColumnHeader;
    readonly events: IEventSubscriber<IGridColumnHeadersEvents>;
    /** The sections the modules offer for a column that hold anything, in order. */
    getMenuSections(header: IGridColumnHeader): IColumnMenuSection[];
    /** Run by the header in question. */
    applyColumnHeaderThemeHooks(builder: ThemeBuilder, header: IGridColumnHeader): void;
    /** Everything the modules draw for a column, in order. */
    getAdornments(header: IGridColumnHeader): IColumnHeaderAdornment[];
}

export class GridColumnHeaders implements IGridColumnHeadersInternal {
    private _services: IGridServiceRegistryInternal;
    public readonly events: IEventEmitter<IGridColumnHeadersEvents> = new EventEmitter<IGridColumnHeadersEvents>();
    public readonly hooks = {
        menuSections: new HookRegistry<GridColumnMenuSectionsHook>(),
        adornments: new HookRegistry<GridColumnHeaderAdornmentsHook>(),
        theme: new HookRegistry<GridColumnHeaderThemeHook>(),
    };

    constructor(parameters: IGridColumnHeadersParameters) {
        this._services = parameters.services;
    }

    public createHeader(parameters: { column: Column; element?: HTMLElement }): IGridColumnHeader {
        return new GridColumnHeader({ services: this._services, ...parameters });
    }

    public render(): void {
        this.events.dispatchEvent('onRenderRequested');
    }

    public getMenuSections(header: IGridColumnHeader): IColumnMenuSection[] {
        const sections: IColumnMenuSection[] = [];
        this.hooks.menuSections.apply(sections, header);
        return sections.filter(section => section.commands.length > 0);
    }

    public applyColumnHeaderThemeHooks(builder: ThemeBuilder, header: IGridColumnHeader): void {
        this.hooks.theme.apply(builder, header);
    }

    public getAdornments(header: IGridColumnHeader): IColumnHeaderAdornment[] {
        const adornments: IColumnHeaderAdornment[] = [];
        this.hooks.adornments.apply(adornments, header);
        return adornments;
    }
}
