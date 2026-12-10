import type { ITheme } from "@fluentui/react";
import { IAvailableRelatedColumn, IColumn, IDataProvider, IInternalDataProvider, ILinkEntityExposedExpression } from "@talxis/client-libraries";
import { HookRegistry, IServiceRegistry, IStateStore, Runtime, ServiceRegistry } from "@core";
import { ILabels, ILabelSet, Labels, LabelsService } from "@labels";
import type { IDatasetControlProps } from "../DatasetControl";
import { DatasetControlSurfacesHook, IDatasetControl, IDatasetControlModule, IDatasetControlModuleMap, IDatasetControlServiceRegistry, IDatasetControlServiceMap, IDatasetControlControlMap, IDatasetControlView, IDatasetControlResolvedView, IDatasetControlViewColumn, IDatasetControlSurface } from "./interfaces";
import { toScopedColumn } from "../adapters/edit-columns/toScopedColumn";
import { UnsavedChangesGuard } from "./UnsavedChangesGuard";
import { DatasetControlState } from "./DatasetControlState";
import { DatasetControlRibbon, IDatasetControlRibbon } from "../adapters/ribbon/DatasetControlRibbon";
import { IViewSwitcher, ViewSwitcher } from "../adapters/view-switcher/ViewSwitcher";
import { IQuickFind, QuickFind } from "../adapters/quick-find/QuickFind";
import { IPagination, Pagination } from "../adapters/pagination/Pagination";
import { IPageSizeSwitcher, PageSizeSwitcher } from "../adapters/page-size-switcher/PageSizeSwitcher";
import { EditColumns, IEditColumns } from "../adapters/edit-columns/EditColumns";
import type { IDatasetControlStore } from "./DatasetControlStore";

const PROVIDER_ERROR_NOTIFICATION_ID = 'provider-error';

export interface IDatasetControlRuntimeParameters {
    getProps: () => IDatasetControlProps;
    /** The control's state, which outlives the runtime: the next mount opens the view it is on. */
    state: DatasetControlState;
    getLabelsService: () => LabelsService;
    theme: ITheme;
}

export class DatasetControlRuntime extends Runtime<IDatasetControlModuleMap, IDatasetControl> implements IDatasetControl {
    public readonly hooks = {
        surfaces: new HookRegistry<DatasetControlSurfacesHook>(),
    };
    private _services = new ServiceRegistry<IDatasetControlServiceMap>();
    private _controls = new ServiceRegistry<IDatasetControlControlMap>();
    public readonly viewSwitcher: IViewSwitcher;
    public readonly ribbon: IDatasetControlRibbon;
    public readonly quickFind: IQuickFind;
    public readonly pagination: IPagination;
    public readonly pageSizeSwitcher: IPageSizeSwitcher;
    public readonly editColumns: IEditColumns;
    private _getProps: () => IDatasetControlProps;
    private _getLabelsService: () => LabelsService;
    private _theme: ITheme;
    private _state: DatasetControlState;
    private _provider?: IDataProvider;
    private _store?: IDatasetControlStore;
    private _isProviderOwned = true;
    private _views: IDatasetControlView[] = [];
    private _viewId?: string;
    private _stopProviderNotifications?: () => void;
    private _view?: IDatasetControlResolvedView;

    constructor(parameters: IDatasetControlRuntimeParameters) {
        super();
        this._getProps = parameters.getProps;
        this._theme = parameters.theme;
        this._state = parameters.state;
        this._getLabelsService = parameters.getLabelsService;
        new UnsavedChangesGuard({ runtime: this });
        this.viewSwitcher = new ViewSwitcher({ datasetControl: this });
        this.ribbon = new DatasetControlRibbon({ datasetControl: this });
        this.quickFind = new QuickFind({ datasetControl: this });
        this.pagination = new Pagination({ datasetControl: this });
        this.pageSizeSwitcher = new PageSizeSwitcher({ datasetControl: this });
        this.editColumns = new EditColumns({ datasetControl: this });
    }

    public get services(): IDatasetControlServiceRegistry {
        return this._services;
    }

    public get controls(): IServiceRegistry<IDatasetControlControlMap> {
        return this._controls;
    }

    public get provider(): IDataProvider {
        return this._services.get('provider');
    }

    public get store(): IDatasetControlStore {
        if (!this._store) {
            throw new Error('The DatasetControl has no store until its onLoad has returned one.');
        }
        return this._store;
    }

    public getSurfaces(): IDatasetControlSurface[] {
        const surfaces: IDatasetControlSurface[] = [];
        this.hooks.surfaces.apply(surfaces);
        return surfaces;
    }

    public getViews(): IDatasetControlView[] {
        return this._views;
    }

    public getViewId(): string | undefined {
        return this._viewId;
    }

    public getView(): IDatasetControlResolvedView | undefined {
        return this._view;
    }

    public getViewStateStore(viewId: string | undefined = this._viewId): IStateStore {
        return this._state.getViewStore(viewId);
    }

    public getStateStore(): IStateStore {
        return this.getViewStateStore();
    }

    public getLabels<T extends Labels>(set: ILabelSet<T>): ILabels<T> {
        return this._getLabelsService().getLabels(set);
    }

    public getTheme(): ITheme {
        return this._theme;
    }

    public getHeight(): string | undefined {
        return this._getProps().height;
    }

    public async loadView(viewId: string): Promise<void> {
        await this._remountBehindBlocker(viewId);
    }

    public async reload(): Promise<void> {
        await this._remountBehindBlocker(this._viewId);
    }

    protected onDestroy(): void {
        this._stopProviderNotifications?.();
        if (this._provider) {
            this._state.save(this._provider, this._viewId);
            this._releaseProvider(this._provider);
        }
        this.viewSwitcher.services.destroy();
        this.ribbon.services.destroy();
        this.pageSizeSwitcher.services.destroy();
        this._controls.destroy();
        this._services.destroy();
    }

    private async _remountBehindBlocker(viewId: string | undefined): Promise<void> {
        const remount = () => {
            this._state.setViewId(viewId);
            this.lifecycle.remount();
        };
        const provider = this._provider as IInternalDataProvider | undefined;
        if (!provider) {
            remount();
            return;
        }
        //resolves without remounting when the user keeps their unsaved changes
        await provider.executeWithUnsavedChangesBlocker(remount);
    }

    protected getModules(): IDatasetControlModule[] {
        return this._getProps().modules ?? [];
    }

    protected async onInit(): Promise<void> {
        const store = await this._getProps().onLoad(this) as IDatasetControlStore;
        const { provider } = store;
        const userQueries = this.modules.find('userQueries');
        this._isProviderOwned = this._getProps().destroyProviderOnUnmount !== false;
        const removeProvider = this._services.provide('provider', provider);
        this._store = store;
        try {
            //the user's views are listed after the host's
            const userViews = userQueries?.getViews() ?? [];
            //the user's default outranks the host's
            const hostViews = (await store.getViews?.() ?? []).map(view => userViews.some(userView => userView.default) ? { ...view, default: false } : view);
            this._views = [...hostViews, ...userViews];
            //a failed view stays on the state, so the remount that retries it opens it again
            const viewId = this._resolveViewId(this._state.getViewId());
            const listed = this._views.find(view => view.id === viewId);
            if (listed) {
                const definition = userQueries?.hasView(listed.id) ? await userQueries.getView(listed.id, provider) : await store.getView!(listed.id, provider);
                this._view = { ...listed, ...definition };
                //set every time, or the previous view's type stays on the provider
                provider.setProperty('groupingType', this._view.grouping?.type ?? 'nested');
                //before the columns, which a related column is resolved through
                const linking = this._view.linking ?? provider.getLinking();
                provider.setLinking(linking);
                provider.setColumns(await this._completeColumns(provider, this._view.columns, linking));
            }
            const kept = this._state.getProviderState(viewId);
            if (kept?.columns) {
                await this._restoreColumns(provider, kept.columns, kept.linking ?? provider.getLinking());
            }
            this._state.restore(provider, viewId);
            //the provider may have prepared and started the first load itself
            if (!provider.isFirstLoadRequested()) {
                await provider.preload();
                await provider.getPaging().loadExactPage(provider.getPaging().pageNumber);
            }
            //the mount went while it loaded, so _destroy has already run without it
            if (this.lifecycle.isDestroyed()) {
                this._releaseProvider(provider);
                return;
            }
            this._provider = provider;
            this._stopProviderNotifications = this._attachProviderError(provider);
            this._viewId = viewId;
            this._state.setViewId(viewId);
        }
        catch (error) {
            removeProvider();
            this._store = undefined;
            this._releaseProvider(provider);
            throw error;
        }
    }

    //kept columns have no metadata, so the view's and the provider's are put back
    private async _restoreColumns(provider: IDataProvider, columns: IDatasetControlViewColumn[], linking: ILinkEntityExposedExpression[]): Promise<void> {
        const viewMetadata = new Map(provider.getColumns().map(column => [column.name, column.metadata]));
        provider.setColumns(await this._completeColumns(provider, columns.map(column => ({ ...column, metadata: viewMetadata.get(column.name) })), linking));
    }

    //a column neither the provider nor the view describes, such as a deleted attribute, is left out
    private async _completeColumns(provider: IDataProvider, columns: IDatasetControlViewColumn[], linking: ILinkEntityExposedExpression[]): Promise<IColumn[]> {
        const [ownColumns, relatedColumns] = await Promise.all([provider.getAvailableColumns(), this._getRelatedColumns(provider, columns, linking)]);
        const definitions = new Map([...ownColumns, ...relatedColumns].map(column => [column.name, column]));
        const unknownColumnNames = columns.filter(column => !definitions.has(column.name) && !column.dataType).map(column => column.name);
        if (unknownColumnNames.length > 0) {
            console.warn(`The view's columns ${unknownColumnNames.join(', ')} are not offered by the provider and are left out.`);
        }
        return columns.filter(column => !unknownColumnNames.includes(column.name)).map(column => this._completeColumn(column, definitions.get(column.name)));
    }

    //its own metadata, so the provider setting up one view's column leaves the others alone
    private _completeColumn(column: IDatasetControlViewColumn, definition: IColumn | undefined): IColumn {
        return definition ? { ...definition, ...column, metadata: { ...definition.metadata, ...column.metadata } } : column as IColumn;
    }

    //named as Edit columns names them, through the link each was added through
    private async _getRelatedColumns(provider: IDataProvider, columns: IDatasetControlViewColumn[], linking: ILinkEntityExposedExpression[]): Promise<IColumn[]> {
        const aliases = new Set(columns.filter(column => column.name.includes('.')).map(column => column.name.split('.')[0]));
        const links = linking.filter(link => !!link.alias && aliases.has(link.alias));
        if (links.length === 0) {
            return [];
        }
        const scopes = await provider.getAvailableRelatedColumns();
        const related = await Promise.all(links.map(async link => {
            const scope = scopes.find(scope => this._isScopeOf(scope, link));
            return scope ? (await provider.getAvailableColumns({ entityName: link.name })).map(column => toScopedColumn(column, link, scope)) : [];
        }));
        return related.flat();
    }

    //Edit columns builds a link from the scope's id attribute and lookup
    private _isScopeOf(scope: IAvailableRelatedColumn, link: ILinkEntityExposedExpression): boolean {
        return scope.name === link.to && scope.relatedEntityPrimaryIdAttribute === link.from;
    }

    //a kept view may have been removed since
    private _resolveViewId(keptViewId: string | undefined): string | undefined {
        if (this._views.some(view => view.id === keptViewId)) {
            return keptViewId;
        }
        const userQueries = this.modules.find('userQueries');
        const firstUserView = this._views.find(view => userQueries?.hasView(view.id));
        return (this._views.find(view => view.requested) ?? this._views.find(view => view.default) ?? firstUserView ?? this._views[0])?.id;
    }

    private _attachProviderError(provider: IDataProvider): () => void {
        const notifications = this.notifications;
        const showError = () => {
            if (provider.isError()) {
                notifications.add({ text: this._escape(provider.getErrorMessage()), level: 'ERROR', id: PROVIDER_ERROR_NOTIFICATION_ID });
            }
            else {
                notifications.remove(PROVIDER_ERROR_NOTIFICATION_ID);
            }
        };
        const unsubscribes = [provider.addEventListener('onError', showError), provider.addEventListener('onNewDataLoaded', showError)];
        showError();
        return () => {
            unsubscribes.forEach(unsubscribe => unsubscribe());
            notifications.remove(PROVIDER_ERROR_NOTIFICATION_ID);
        };
    }

    //a message is drawn as HTML, and the error comes from the server
    private _escape(text: string): string {
        return text.replace(/[&<>"']/g, character => `&#${character.charCodeAt(0)};`);
    }

    private _releaseProvider(provider: IDataProvider): void {
        if (this._isProviderOwned) {
            provider.destroy();
        }
    }
}