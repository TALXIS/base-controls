import { IEventSubscriber, HookRegistry, IHookPoint } from "@core";
import { LabelsOf } from "@labels";
import { createElement } from "react";
import type { IUiCommand } from "@ui/slots";
import { ColumnFilter, DataTypes, FieldValue, Filtering, IColumn, IInternalDataProvider, IRecord, Type as FilterType, EventEmitter, IEventEmitter } from "@talxis/client-libraries";
import { IParameters } from "@pcf/interfaces";
import { GRID_FILTERING_LABELS } from "./labels";
import { GridFilteringIconComponents, IGridFilteringComponents } from "./components";
import { FilterCalloutHost } from "./adapters/filter-callout-host/FilterCalloutHost";
import { IGridColumnHeader } from "../../adapters/column-header/root/GridColumnHeader";
import { IColumnHeaderAdornment, IColumnMenuSection } from "../../adapters/column-header/root/GridColumnHeaders";
import { IGridFilteringServiceRegistry } from "./interfaces";
import { IGridSurface } from "../../adapters/surfaces/GridSurfaces";
import { GRID_MODULE_PRIORITY } from "../priorities";

declare module "../../interfaces" {
    interface IGridModuleMap {
        /** Filtering the grid by a column. */
        filtering: IGridFiltering;
    }
}

/** What changed about the filter a column header has open. */
export interface IGridFilteringEvents {
    /** A column's filter was opened. */
    onFilterOpened: (columnName: string) => void;
    /** Whatever was open was closed. */
    onFilterClosed: () => void;
}

const LOOKUP_DATA_TYPES = new Set<string>(['Lookup.Customer', 'Lookup.Owner', 'Lookup.Regarding', 'Lookup.Simple']);

/** Which of a column's filter controls the parameters are for. */
export type GridFilterControl = 'operator' | 'value';

/** Which filter control a hook is running for. */
export interface IGridFilterControlHookParameters {
    column: IColumn;
    control: GridFilterControl;
    /** Which value control, where an operator such as between takes two. */
    index: number;
}

/** A hook over the parameters a filter control is handed. */
export type GridFilterControlParametersHook = (result: { parameters: IParameters }, parameters: IGridFilterControlHookParameters) => void;

export interface IGridFilteringParameters {
    /** This module's own locator. */
    services: IGridFilteringServiceRegistry;
}

export interface IGridFilteringHooks {
    /** The parameters the filter callout's controls are handed. */
    readonly filterControlParameters: IHookPoint<GridFilterControlParametersHook>;
}

/** Filtering the grid by a column. */
export interface IGridFiltering {
    /** Subscribe to the filter callout's events. */
    readonly events: IEventSubscriber<IGridFilteringEvents>;
    /** The filters applied, column by column. */
    getFiltering(): Filtering;
    /** Whether the user may filter by the column. */
    isColumnFilterable(column: IColumn): boolean;
    /** Whether the grid is filtered by the column. */
    isFiltered(column: IColumn): boolean;
    /** The column's filter, applied or not. */
    getColumnFilter(columnName: string): ColumnFilter;
    /** Removes the column's filter. */
    removeColumnFilter(columnName: string, saveToDataset?: boolean): void;
    /** @param target What to draw the filter against, where the caller knows. */
    openFilter(columnName: string, target?: HTMLElement): void;
    /** Closes the filter callout. */
    closeFilter(): void;
    readonly hooks: IGridFilteringHooks;
    /** Which column's filter callout is open, if any. */
    getOpenColumnName(): string | undefined;
    /** What the open filter is drawn against: the header it was opened from. */
    getOpenTarget(): HTMLElement | undefined;
    /** The parameters a filter control is handed: the ones it came with, the grid's defaults, then the hooks. */
    getFilterControlParameters(parameters: IParameters, filterControl: IGridFilterControlHookParameters): IParameters;
    /** The parts of what this module draws, as the caller replaced them. */
    readonly components: IGridFilteringComponents;
}

export class GridFiltering implements IGridFiltering {
    private _services: IGridFilteringServiceRegistry;
    private _filtering: Filtering;
    public readonly events: IEventEmitter<IGridFilteringEvents> = new EventEmitter<IGridFilteringEvents>();
    private _openColumnName?: string;
    private _openTarget?: HTMLElement;
    public readonly hooks = {
        filterControlParameters: new HookRegistry<GridFilterControlParametersHook>(),
    };

    constructor(parameters: IGridFilteringParameters) {
        this._services = parameters.services;
        this._filtering = new Filtering(this._provider, FieldValue);
        this._addHooks();
    }

    public getFilterControlParameters(parameters: IParameters, filterControl: IGridFilterControlHookParameters): IParameters {
        const result = { parameters: { ...parameters } };
        if (filterControl.control === 'value') {
            Object.assign(result.parameters, this._getDefaultValueControlParameters(result.parameters, filterControl.column));
        }
        this.hooks.filterControlParameters.apply(result, filterControl);
        return result.parameters;
    }

    private _getDefaultValueControlParameters(parameters: IParameters, column: IColumn): IParameters {
        const result: IParameters = {
            EnableOptionSetColors: { raw: this._services.get('gridServices').get('settings').isOptionSetColorsEnabled(), type: DataTypes.TwoOptions },
        };
        //a lookup filters among existing records and asks for one view type
        if (LOOKUP_DATA_TYPES.has(column.dataType) && parameters.value) {
            const originalGetAllViews = parameters.value.getAllViews;
            result.IsInlineNewEnabled = { raw: false };
            result.value = { ...parameters.value, getAllViews: (...args: any[]) => originalGetAllViews(...args, 1) };
        }
        return result;
    }

    private _addHooks(): void {
        const gridServices = this._services.get('gridServices');
        //the callout is a surface over the grid
        gridServices.get('surfaces').hooks.surfaces.add(this._onSurfaces, GRID_MODULE_PRIORITY.filtering);
        gridServices.get('columns').headers.hooks.menuSections.add(this._onMenuSection, GRID_MODULE_PRIORITY.filtering);
        gridServices.get('columns').headers.hooks.adornments.add(this._onColumnHeaderAdornments, GRID_MODULE_PRIORITY.filtering);
    }

    private _onSurfaces = (surfaces: IGridSurface[]): void => {
        surfaces.push({ key: 'filterCallout', onRender: () => createElement(FilterCalloutHost) });
    };

    public getFiltering(): Filtering {
        return this._filtering;
    }

    public isColumnFilterable(column: IColumn): boolean {
        return (column.metadata?.SupportedFilterConditionOperators ?? []).length > 0;
    }

    public isFiltered(column: IColumn): boolean {
        return this._filtering.getColumnFilter(column.name).isAppliedToDataset();
    }

    public getColumnFilter(columnName: string) {
        return this._filtering.getColumnFilter(columnName);
    }

    public removeColumnFilter(columnName: string, saveToDataset?: boolean): void {
        this._filtering.removeColumnFilter(columnName);
        if (!saveToDataset) {
            return;
        }
        this._withUnsavedChangesBlocker(() => {
            const filterExpression = this._filtering.getFilterExpression(FilterType.And.Value);
            if (!filterExpression) {
                throw new Error('Unexpected error when clearing column filter.');
            }
            this._provider.setFiltering(filterExpression);
            this._provider.refresh();
        });
    }

    public getOpenColumnName(): string | undefined {
        return this._openColumnName;
    }

    public getOpenTarget(): HTMLElement | undefined {
        return this._openTarget;
    }

    public openFilter(columnName: string, target?: HTMLElement): void {
        this._openColumnName = columnName;
        this._openTarget = target;
        this.events.dispatchEvent('onFilterOpened', columnName);
    }

    public closeFilter(): void {
        this._openColumnName = undefined;
        this._openTarget = undefined;
        this.events.dispatchEvent('onFilterClosed');
    }

    /** What a column's menu offers: opening the filter, and clearing it. */
    private _onMenuSection = (sections: IColumnMenuSection[], header: IGridColumnHeader): void => {
        const column = header.getColumn();
        if (!column || !this.isColumnFilterable(column)) {
            return;
        }
        const mine: IUiCommand[] = [{
            key: 'filter',
            text: this._labels.get('gridFiltering.filterMenuFilterBy'),
            iconName: 'Filter',
            //the header the menu was opened from is what the filter is drawn against
            onExecute: () => this.openFilter(column.name, header.getElement()),
        }];
        if (this.isFiltered(column)) {
            mine.push({
                key: 'clearFilter',
                text: this._labels.get('gridFiltering.clear'),
                iconName: 'ClearFilter',
                onExecute: () => this.removeColumnFilter(column.name, true),
            });
        }
        sections.push({ key: 'filtering', title: this._labels.get('gridFiltering.menuSection'), commands: mine });
    };

    /** The funnel, while a filter is applied to the dataset. */
    private _onColumnHeaderAdornments = (adornments: IColumnHeaderAdornment[], header: IGridColumnHeader): void => {
        const column = header.getColumn();
        if (!column || !this.isFiltered(column)) {
            return;
        }
        adornments.push({
            key: 'filter',
            placement: 'suffix',
            onRender: () => ({ ...GridFilteringIconComponents, ...this.components.filterIcon }).onRenderIcon(),
        });
    };

    private _withUnsavedChangesBlocker(write: () => void): void {
        (this._provider as IInternalDataProvider).executeWithUnsavedChangesBlocker(write);
    }

    private get _provider() {
        return this._services.get('gridServices').get('provider');
    }

    public get components(): IGridFilteringComponents {
        return this._services.get('components');
    }

    private get _labels(): LabelsOf<typeof GRID_FILTERING_LABELS> {
        return this._services.get('gridServices').get('labels').getLabels(GRID_FILTERING_LABELS);
    }
}
