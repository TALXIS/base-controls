import { IPcfContext } from "@pcf/interfaces";
import { ColDef, ColumnApiModule, ColumnAutoSizeModule, EventApiModule, GetRowIdParams, GridReadyEvent, GridStateModule, ManagedGridOptionKey, ManagedGridOptions, ModuleRegistry, RenderApiModule, RowApiModule, RowAutoHeightModule, RowStyleModule, ScrollApiModule } from "ag-grid-community";
import { AgGridReactProps } from "ag-grid-react";
import { EventEmitter, IDataProvider, IEventEmitter, IRecord, IRecordDeleteOperationResult } from "@talxis/client-libraries";
import { ITheme } from "@theme";
import { HookRegistry, IStateStore, IRuntimePartMap, Runtime, ServiceRegistry } from "@core";
import { ILabels, ILabelSet, Labels, LabelsService } from "@labels";
import { RowLoading } from "../../adapters/row/loading";
import { EmptyStateAdapter } from "../../adapters/overlay/empty-state";
import type { IDatasetControl } from "@controls/dataset-control/runtime/interfaces";
import { IGridProps, IGridModule, IGridModuleMap, IGridOpenRecordParameters } from "../../interfaces";
import { IGridServiceRegistry, IGridServiceMap } from "../interfaces";
import { IGrid, IGridEvents } from "./interfaces";
import { ISettings, Settings } from "../settings";
import { IRows, Rows } from "../../adapters/row/Rows";
import { GridValidation, IGridValidation } from "../validation";
import { Columns, IColumns } from "../columns";
import { Cells, ICells } from "../../adapters/cell/root/Cells";
import { Fields, IFields } from "../fields";
import { IKeyboard, Keyboard } from "../keyboard";
import { ColumnLayout } from "../column-layout";
import { EmptyState } from "../../adapters/overlay/empty-state/EmptyState";
import { ProviderLoading } from "../provider-loading";
import { GridTheme, IGridTheme } from "../theme";
import { IViewport, Viewport } from "../viewport";

/** The AG Grid modules every grid needs, whichever modules it runs. */
const RUNTIME_AG_GRID_MODULES = [EventApiModule, RowApiModule, ColumnApiModule, ScrollApiModule, RenderApiModule, GridStateModule, ColumnAutoSizeModule, RowAutoHeightModule, RowStyleModule];

/** What AG Grid reads once, when it is created. */
export interface IGridAgGridInitialOptions {
    //plus the managed keys AG Grid needs before it hands over an api
    options: Omit<AgGridReactProps<IRecord>, ManagedGridOptionKey> & Pick<AgGridReactProps<IRecord>, 'rowHeight' | 'animateRows' | 'onGridReady' | 'onGridPreDestroyed'>;
}

/** What AG Grid can be handed at any time. */
export interface IGridAgGridOptions {
    options: ManagedGridOptions<IRecord>;
}

/** A hook over the options AG Grid reads only once, when it is created. */
export type GridAgGridInitialOptionsHook = (result: IGridAgGridInitialOptions) => void;

/** A hook over the options AG Grid can be handed at any time. */
export type GridAgGridOptionsHook = (result: IGridAgGridOptions) => void;

/** A record the grid is about to open; a hook that opens it itself sets `isHandled`. */
export interface IGridOpenRecordRequest extends IGridOpenRecordParameters {
    isHandled: boolean;
}

/** Opens a record in place of the provider, by setting `isHandled`. */
export type GridOpenRecordHook = (request: IGridOpenRecordRequest) => void;

/** Something a module draws over the grid. */
export interface IGridSurface {
    key: string;
    /** What it draws, or `null` while the module has nothing to show. */
    onRender: () => JSX.Element | null;
}

/** A hook over what the modules draw over the grid. */
export type GridSurfacesHook = (surfaces: IGridSurface[]) => void;

export interface IGridRuntimeParameters {
    /** The current props, read on demand so the grid follows them. */
    getProps: () => IGridProps;
    /** The host context. */
    pcfContext: IPcfContext;
    /** The control's theme. */
    theme: ITheme;
    /** The grid's own entry in the state store. */
    state: IStateStore;
    /** The DatasetControl the grid is inside; its provider is the grid's. */
    datasetControl: IDatasetControl;
    /** Resolves the strings the grid and its modules render. */
    getLabelsService: () => LabelsService;
}

export class GridRuntime extends Runtime<IRuntimePartMap, IGridModuleMap, IGrid> implements IGrid {
    private _services = new ServiceRegistry<IGridServiceMap>();
    private _getProps: () => IGridProps;
    private _getLabelsService: () => LabelsService;
    private _state: IStateStore;
    private _pcfContext: IPcfContext;
    private _datasetControl: IDatasetControl;
    private _provider: IDataProvider;
    private _fluentTheme: ITheme;
    private _settings: Settings;
    private _theme: GridTheme;
    private _columns: Columns;
    private _cells: Cells;
    private _rows: Rows;
    private _validation: GridValidation;
    private _keyboard: Keyboard;
    private _fields: Fields;
    private _viewport: Viewport;
    private _providerLoading: ProviderLoading;
    public readonly hooks = {
        agGridInitialOptions: new HookRegistry<GridAgGridInitialOptionsHook>(),
        agGridOptions: new HookRegistry<GridAgGridOptionsHook>(),
        openRecord: new HookRegistry<GridOpenRecordHook>(),
        surfaces: new HookRegistry<GridSurfacesHook>(),
    };
    private _agGridProps?: IGridAgGridInitialOptions['options'];
    /** What AG Grid was last handed. */
    private _appliedAgGridOptions: ManagedGridOptions<IRecord> = {};
    private _removeGridApi?: () => void;
    private _resolveGridReady?: () => void;
    private _columnDefs?: ColDef<IRecord>[];
    public readonly events: IEventEmitter<IGridEvents> = new EventEmitter<IGridEvents>();

    constructor({ getProps, pcfContext, theme, state, datasetControl, getLabelsService }: IGridRuntimeParameters) {
        super();
        this._getProps = getProps;
        this._getLabelsService = getLabelsService;
        this._state = state;
        this._pcfContext = pcfContext;
        this._datasetControl = datasetControl;
        this._provider = datasetControl.provider;
        this._fluentTheme = theme;
        //first api listener so the others find the options applied
        this._services.observe('gridApi', () => this.refreshAgGridOptions());

        //everything below reads the props and the provider through these
        this._settings = new Settings({ getProps, datasetControl });
        this._theme = new GridTheme({ theme, rowHeight: this._settings.getDefaultRowHeight() });
        this._columns = new Columns({ grid: this });
        this._cells = new Cells({ grid: this });
        this._rows = new Rows({ grid: this });
        this._validation = new GridValidation({ grid: this });
        this._keyboard = new Keyboard({ grid: this });
        this._fields = new Fields({ grid: this });
        //all three wire themselves to the api and the provider
        new ColumnLayout({ grid: this });
        new EmptyState({ grid: this });
        this._viewport = new Viewport({ grid: this });
        this._providerLoading = new ProviderLoading({ grid: this });
    }

    public get services(): IGridServiceRegistry {
        return this._services;
    }

    public get settings(): ISettings {
        return this._settings;
    }

    public get theme(): IGridTheme {
        return this._theme;
    }

    public get columns(): IColumns {
        return this._columns;
    }

    public get cells(): ICells {
        return this._cells;
    }

    public get rows(): IRows {
        return this._rows;
    }

    public get validation(): IGridValidation {
        return this._validation;
    }

    public get keyboard(): IKeyboard {
        return this._keyboard;
    }

    public get fields(): IFields {
        return this._fields;
    }

    public get viewport(): IViewport {
        return this._viewport;
    }

    public get state(): IStateStore {
        return this._state;
    }

    public get pcfContext(): IPcfContext {
        return this._pcfContext;
    }

    public get datasetControl(): IDatasetControl {
        return this._datasetControl;
    }

    public get provider(): IDataProvider {
        return this._provider;
    }

    public get fluentTheme(): ITheme {
        return this._fluentTheme;
    }

    public getLabels<T extends Labels>(set: ILabelSet<T>): ILabels<T> {
        return this._getLabelsService().getLabels(set);
    }

    public getSurfaces(): IGridSurface[] {
        const surfaces: IGridSurface[] = [];
        this.hooks.surfaces.apply(surfaces);
        return surfaces;
    }

    public refreshAgGridOptions(): void {
        const gridApi = this._services.find('gridApi');
        if (!gridApi) {
            return;
        }
        const next = this._evaluateAgGridOptions();
        const previous = this._appliedAgGridOptions;
        //in the order the hooks wrote them
        const keys = new Set([...Object.keys(next), ...Object.keys(previous)] as ManagedGridOptionKey[]);
        for (const key of keys) {
            if (next[key] !== previous[key]) {
                gridApi.setGridOption(key, next[key]);
            }
        }
        this._appliedAgGridOptions = next;
    }

    /** The props AG Grid is created with, after the hooks. */
    public getAgGridProps(): AgGridReactProps<IRecord> {
        //later options reach AG Grid through `refreshAgGridOptions`
        this._agGridProps ??= this._evaluateAgGridInitialOptions();
        return this._agGridProps;
    }

    public openRecord(parameters: IGridOpenRecordParameters): void {
        const request: IGridOpenRecordRequest = { ...parameters, isHandled: false };
        this.hooks.openRecord.apply(request);
        if (request.isHandled) {
            return;
        }
        //a grouped row's provider has none of the root's interceptors
        this._provider.openDatasetItem(parameters.reference, { columnName: parameters.columnName });
    }

    protected getModules(): IGridModule[] {
        return this._getProps().modules;
    }

    protected async onInit(): Promise<void> {
        if (!this.modules.find('rowModel')) {
            throw new Error('The grid needs a row model module: render ClientSideGrid or ServerSideGrid, or add createClientSideRowModelModule() to modules.');
        }
        //before AG Grid is constructed, which the host renders once the grid is ready
        ModuleRegistry.registerModules([...RUNTIME_AG_GRID_MODULES, ...this.getModules().flatMap(module => module.agGridModules ?? [])]);
        await this._getProps().onLoad?.(this);
        //after the modules so their api and provider listeners run first
        this._services.observe('gridApi', () => this._onGridApiAvailable());
        this.lifecycle.waitUntil(new Promise<void>(resolve => this._resolveGridReady = resolve));
    }

    protected onDestroy(): void {
        //AG Grid may unmount after this, so its api listeners clean up while it still answers
        this._removeGridApi?.();
        this._services.destroy();
        this._validation.destroy();
        this._providerLoading.destroy();
    }

    private _evaluateAgGridInitialOptions(): IGridAgGridInitialOptions['options'] {
        const result: IGridAgGridInitialOptions = {
            options: {
                rowModelType: this.modules.get('rowModel').type,
                rowHeight: this._settings.getDefaultRowHeight(),
                enableGroupEdit: true,
                animateRows: false,
                getRowId: this._getRowId,
                onGridReady: this._onGridReady,
                onGridPreDestroyed: this._onGridPreDestroyed,
                noRowsOverlayComponent: EmptyStateAdapter,
            },
        };
        this.hooks.agGridInitialOptions.apply(result);
        return result.options;
    }

    private _evaluateAgGridOptions(): ManagedGridOptions<IRecord> {
        const result: IGridAgGridOptions = {
            options: {
                loadingCellRenderer: RowLoading,
                suppressDragLeaveHidesColumns: true,
                enterNavigatesVertically: true,
                enterNavigatesVerticallyAfterEdit: true,
                //a grid with no height grows with its rows up to the theme's cap
                domLayout: this._settings.getHeight() ? 'normal' : 'autoHeight',
                //AG Grid shows its scrollbar late, which resets a restored scroll to the top
                alwaysShowVerticalScroll: true,
                columnDefs: this._columnDefs,
            },
        };
        this.hooks.agGridOptions.apply(result);
        return result.options;
    }

    private _onGridApiAvailable(): () => void {
        const provider = this._provider;
        const unsubscribes = [
            provider.addEventListener('onNewDataLoaded', this._onNewDataLoaded),
            provider.addEventListener('onAfterRecordsDeleted', this._onAfterRecordsDeleted),
        ];
        //loading the provider is the DatasetControl's, so the grid only draws what is there or waits for it
        if (provider.isFirstLoadRequested() && !provider.isLoading()) {
            this._onNewDataLoaded();
        }
        else {
            this._columnDefs = this._columns.getColumnDefinitions();
            this.refreshAgGridOptions();
        }
        return () => unsubscribes.forEach(unsubscribe => unsubscribe());
    }

    private _onNewDataLoaded = (): void => {
        //the server-side model reads grouping off the columns while it reloads
        this._columnDefs = this._columns.getColumnDefinitions();
        this.refreshAgGridOptions();
        this.modules.get('rowModel').refresh();
        this.events.dispatchEvent('onDataLoaded');
    };

    private _onAfterRecordsDeleted = (results: IRecordDeleteOperationResult[]): void => {
        const deletedIds = new Set(results.filter(result => result.success).map(result => result.recordId));
        if (deletedIds.size === 0) {
            return;
        }
        const selectedIds = this._provider.getSelectedRecordIds();
        if (selectedIds.some(id => deletedIds.has(id))) {
            this._provider.setSelectedRecordIds(selectedIds.filter(id => !deletedIds.has(id)));
        }
        this.modules.get('rowModel').refresh();
    };

    private _getRowId = (params: GetRowIdParams<IRecord>): string => `${params.data.getRecordId()}`;

    private _onGridReady = (event: GridReadyEvent<IRecord>): void => {
        this._removeGridApi = this._services.provide('gridApi', event.api);
        this._resolveGridReady?.();
    };

    private _onGridPreDestroyed = (): void => {
        this._removeGridApi?.();
        this._appliedAgGridOptions = {};
    };
}
