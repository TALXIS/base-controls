import { ColDef } from "ag-grid-community";
import type { IUiCommand } from "@ui/slots";
import { DataTypes, IColumn, IInternalDataProvider, IRecord, Sorting as ProviderSorting } from "@talxis/client-libraries";
import { LabelsOf } from "@labels";
import { GRID_SORTING_LABELS } from "./labels";
import { GridSortingIconComponents, IGridSortingComponents } from "./components";
import { IColumnHeader } from "../../adapters/column-header/root/ColumnHeader";
import { IColumnHeaderAdornment, IColumnMenuSection } from "../../adapters/column-header/root/ColumnHeaders";
import { IGridSortingServiceRegistry } from "./interfaces";
import { GRID_MODULE_PRIORITY } from "../priorities";

declare module "../../interfaces" {
    interface IGridModuleMap {
        /** Sorting the grid by a column. */
        sorting: ISorting;
    }
}


export interface ISortingParameters {
    /** This module's own locator. */
    services: IGridSortingServiceRegistry;
}

/** Sorting the grid by a column. */
export interface ISorting {
    /** The columns the grid is sorted by, in order. */
    getSorting(): ProviderSorting;
    /** Whether the user may sort by the column. */
    isColumnSortable(column: IColumn): boolean;
    /** Whether the grid is sorted by the column. */
    isSorted(column: IColumn): boolean;
    /** Whether the grid is sorted by the column, descending. */
    isSortedDescending(column: IColumn): boolean;
    /**
     * Sorts by the column.
     * @param appendToExisting Adds to the sorting already applied.
     */
    sortColumn(columnName: string, descending?: boolean, appendToExisting?: boolean): void;
    /** Stops sorting by the column. */
    clearColumnSorting(columnName: string): void;
    /** What sorting a column reads as, by the type it holds. */
    getSortingLabel(columnName: string, descending?: boolean): string;
    /** The parts of what this module draws, as the caller replaced them. */
    readonly components: IGridSortingComponents;
}

export class Sorting implements ISorting {
    private _services: IGridSortingServiceRegistry;
    private _sorting: ProviderSorting;

    constructor(parameters: ISortingParameters) {
        this._services = parameters.services;
        this._sorting = new ProviderSorting(this._provider);
        this._addHooks();
    }

    private _addHooks(): void {
        const gridServices = this._services.get('gridServices');
        gridServices.get('columns').hooks.columnDefinitions.add(this._onColumnDefinitions, GRID_MODULE_PRIORITY.sorting);
        gridServices.get('columns').headers.hooks.menuSections.add(this._onMenuSection, GRID_MODULE_PRIORITY.sorting);
        gridServices.get('columns').headers.hooks.adornments.add(this._onColumnHeaderAdornments, GRID_MODULE_PRIORITY.sorting);
    }

    public getSorting(): ProviderSorting {
        return this._sorting;
    }

    public isColumnSortable(column: IColumn): boolean {
        return !column.disableSorting;
    }

    public isSorted(column: IColumn): boolean {
        return this._provider.getSorting().some(sorted => sorted.name === column.name);
    }

    public isSortedDescending(column: IColumn): boolean {
        return this._provider.getSorting().find(sorted => sorted.name === column.name)?.sortDirection === 1;
    }

    public sortColumn(columnName: string, descending?: boolean, appendToExisting?: boolean): void {
        this._withUnsavedChangesBlocker(() => {
            this._sorting.getColumnSorting(columnName).setSortValue(descending ? 1 : 0, appendToExisting ?? false);
            this._provider.refresh();
        });
    }

    public clearColumnSorting(columnName: string): void {
        this._withUnsavedChangesBlocker(() => {
            this._sorting.getColumnSorting(columnName).clear();
            this._provider.refresh();
        });
    }

    /** Puts `sortable` on the definitions. */
    private _onColumnDefinitions = (columnDefs: ColDef<IRecord>[]): void => {
        for (const colDef of columnDefs) {
            const columnName = colDef.colId ?? colDef.field;
            const column = columnName ? this._provider.getColumnsMap()[columnName] : undefined;
            if (column) {
                colDef.sortable = this.isColumnSortable(column);
            }
        }
    };

    /** What a column's menu offers: the two directions, and clearing them. */
    private _onMenuSection = (sections: IColumnMenuSection[], header: IColumnHeader): void => {
        const column = header.getColumn();
        //the definition's word, which the caller's colDefs have the last of
        if (!column || !header.getColDef().sortable) {
            return;
        }
        const mine: IUiCommand[] = [{
            key: 'sort_asc',
            checked: this.isSorted(column) && !this.isSortedDescending(column),
            text: this.getSortingLabel(column.name, false),
            iconName: 'SortUp',
            onExecute: parameters => this.sortColumn(column.name, false, parameters?.shiftKey),
        }, {
            key: 'sort_desc',
            checked: this.isSorted(column) && this.isSortedDescending(column),
            text: this.getSortingLabel(column.name, true),
            iconName: 'SortDown',
            onExecute: parameters => this.sortColumn(column.name, true, parameters?.shiftKey),
        }];
        if (this.isSorted(column)) {
            mine.push({
                key: 'clear',
                text: this._labels.get('gridSorting.clear'),
                iconName: 'ClearSelection',
                onExecute: () => this.clearColumnSorting(column.name),
            });
        }
        sections.push({ key: 'sorting', title: this._labels.get('gridSorting.menuSection'), commands: mine });
    };

    /** The sort direction, as the header shows it. */
    private _onColumnHeaderAdornments = (adornments: IColumnHeaderAdornment[], header: IColumnHeader): void => {
        const column = header.getColumn();
        if (!column || !this.isSorted(column)) {
            return;
        }
        adornments.push({
            key: 'sort',
            placement: 'suffix',
            onRender: () => {
                const descending = this.isSortedDescending(column);
                return ({ ...GridSortingIconComponents, ...this.components.sortIcon }).onRenderIcon({ descending });
            },
        });
    };


    public getSortingLabel(columnName: string, descending?: boolean): string {
        const column = this._services.get('gridServices').get('provider').getColumnsMap()[columnName]!;
        switch (column.dataType) {
            case DataTypes.WholeNone:
            case DataTypes.Decimal:
            case DataTypes.WholeDuration:
            case DataTypes.Currency: {
                if (!descending) {
                    return this._labels.get('gridSorting.sortNumberAscending')
                }
                return this._labels.get('gridSorting.sortNumberDescending')
            }
            case DataTypes.DateAndTimeDateAndTime:
            case DataTypes.DateAndTimeDateOnly: {
                if (!descending) {
                    return this._labels.get('gridSorting.sortDateAscending')
                }
                return this._labels.get('gridSorting.sortDateDescending')
            }
            case DataTypes.TwoOptions: {
                const [first, second] = column.metadata?.OptionSet ?? [];
                //metadata without both options reads like text
                if (!first || !second) {
                    return this._labels.get(descending ? 'gridSorting.sortTextDescending' : 'gridSorting.sortTextAscending');
                }
                if (!descending) {
                    return `${first.Label} ${this._labels.get('gridSorting.sortTwoOptionsJoint')} ${second.Label}`
                }
                return `${second.Label} ${this._labels.get('gridSorting.sortTwoOptionsJoint')} ${first.Label}`
            }
            default: {
                if (!descending) {
                    return this._labels.get('gridSorting.sortTextAscending')
                }
                return this._labels.get('gridSorting.sortTextDescending')
            }
        }

    }

    private _withUnsavedChangesBlocker(write: () => void): void {
        (this._provider as IInternalDataProvider).executeWithUnsavedChangesBlocker(write);
    }

    private get _provider() {
        return this._services.get('gridServices').get('provider');
    }

    public get components(): IGridSortingComponents {
        return this._services.get('components');
    }

    private get _labels(): LabelsOf<typeof GRID_SORTING_LABELS> {
        return this._services.get('gridServices').get('labels').getLabels(GRID_SORTING_LABELS);
    }
}
