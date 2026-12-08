import { LabelsOf } from "@labels";
import { ColDef, GridApi, IRowNode, RowGroupOpenedEvent } from "ag-grid-community";
import { FontWeights } from "@fluentui/react";
import { DataProvider, DataTypes, Grouping, IColumn, IGroupByMetadata, IDataProvider, IInternalDataProvider, IRecord } from "@talxis/client-libraries";
import { ThemeBuilder } from "@theme";
import { GRID_GROUPING_LABELS } from "./labels";
import { GridGroupingIconComponents, IGridGroupingComponents } from "./components";
import { IGridColumnHeader } from "../../adapters/column-header/root/GridColumnHeader";
import { IColumnHeaderAdornment, IColumnMenuSection } from "../../adapters/column-header/root/GridColumnHeaders";
import { IGridGroupingServiceRegistry } from "./interfaces";
import { GroupExpansionHeader } from "./adapters/group-expansion-header/GroupExpansionHeader";
import { CellEmptyRenderer } from "../../adapters/cells/empty-cell-renderer/CellEmptyRenderer";
import { GroupCell } from "./adapters/group-cell/GroupCell";
import { IGridRowModelGrouping } from "../../runtime/row-model";
import type { GridSelectionStateHook, GridSelectRecordsHook } from "../row-selection";
import { GRID_MODULE_CELL_THEME_PRIORITY, GRID_MODULE_PRIORITY } from "../priorities";
import { GridCellLockHook } from "../editing/GridLocks";
import { listenToGridApi } from "../../runtime/grid/listenToGridApi";
import type { GridControlHook, IGridCellRowResult } from "../../adapters/cells/root/GridCells";

declare module "../../interfaces" {
    interface IGridModuleMap {
        /** Grouping the rows by a column. */
        grouping: IGridGrouping;
    }
}


/** The chevron and the count a group row draws beside the value. */
const GROUPED_COLUMN_WIDTH_OFFSET = 80;

/** The key the expansion column takes. */
export const GROUP_EXPANSION_COLUMN_KEY = 'groupExpansion';

/** How many children a group loads before it stops and says so. */
const CHILD_LIMIT = 5000;

/** How many groups load their records at the same time while a selection waits for them. */
const CONCURRENT_GROUP_LOADS = 5;

const GROUPING_STATE_KEY = 'grouping';

interface IGroupingState {
    expandedLevel: number;
    /** Groups the user opened (`true`) or closed (`false`) against the level, by row id. */
    toggledGroups: { [rowId: string]: boolean };
}

export interface IGroupingSettings {
    /** Whether a column's menu offers grouping. */
    enableUserGrouping: boolean;
    /** How many levels open themselves. */
    defaultExpandedLevel: number;
    /** Whether a grouped column is pinned to the left. */
    pinGroupedColumns: boolean;
    /** How many groups a selection may load before it is refused; no limit when unset. */
    maxSelectionGroupLoads?: number;
}

export interface IGridGroupingParameters {
    /** This module's own locator. */
    services: IGridGroupingServiceRegistry;
    /** Anything left out takes its default. */
    settings?: Partial<IGroupingSettings>;
}

/** Grouping the rows by a column, on whichever row model the grid runs. */
export interface IGridGrouping {
    /** Whether the rows are grouped by the column. */
    isColumnGrouped(column: IColumn): boolean;
    /** Whether the rows may be grouped by the column. */
    canGroupColumn(column: IColumn): boolean;
    /** How many levels of groups are open. */
    getExpandedLevel(): number;
    /** The deepest level there is to open. */
    getDeepestLevel(): number;
    /** Opens the groups down to a level and closes the rest. */
    setExpandedLevel(level: number): void;
    /** Groups the rows by the column, or stops grouping by it. */
    toggleColumnGroup(columnName: string): void;
    /** Whether the row stands for a group rather than for a record. */
    isGroupRow(node: IRowNode<IRecord>): boolean;
    /** The name a row holds a grouped column's value under. */
    getGroupedValueColumnName(record: IRecord, columnName: string): string;
    /** How many records a group holds when the column's aggregation is a count. */
    getGroupedCount(record: IRecord, columnName: string): number | undefined;
    /** Whether the row stands for a group of this column. */
    isRowGroupedBy(record: IRecord, columnName: string): boolean;
    /** Whether a row's cell in this column carries the chevron that opens it. */
    isColumnExpandable(record: IRecord, columnName: string): boolean;
    toggleGroup(node: IRowNode<IRecord>): void;
    /** The parts of what this module draws, as the caller replaced them. */
    readonly components: IGridGroupingComponents;
    /** Called as the grid tears down. */
    destroy(): void;
}

export class GridGrouping implements IGridGrouping {
    private _services: IGridGroupingServiceRegistry;
    private _settings: IGroupingSettings;
    private _grouping: Grouping;
    private _rowModelGrouping?: IGridRowModelGrouping;
    /** How many levels of groups are open. */
    private _expandedLevel: number;
    //what the user opened or closed against the level, by row id
    private _toggledGroups = new Map<string, boolean>();
    private _hasReportedChildLimit = false;
    private _pinnedColumnNames = new Set<string>();
    private _providerUnsubscribes: (() => void)[];

    constructor(parameters: IGridGroupingParameters) {
        this._services = parameters.services;
        const {
            enableUserGrouping = true,
            defaultExpandedLevel = -1,
            pinGroupedColumns = true,
            maxSelectionGroupLoads,
        } = parameters.settings ?? {};
        this._settings = { enableUserGrouping, defaultExpandedLevel, pinGroupedColumns, maxSelectionGroupLoads };
        const state = this._gridServices.get('state').get<IGroupingState>(GROUPING_STATE_KEY);
        this._expandedLevel = state?.expandedLevel ?? defaultExpandedLevel;
        this._toggledGroups = new Map(Object.entries(state?.toggledGroups ?? {}));
        this._grouping = new Grouping(this._provider);
        this._gridServices.get('grid').modules.observe('rowModel', rowModel => {
            this._rowModelGrouping = rowModel.createGrouping({ isGroupOpenByDefault: this._isGroupOpenByDefault });
        });
        this._gridServices.observe('gridApi', gridApi => {
            this._pinGroupedColumns(gridApi);
            return listenToGridApi(gridApi, {
                rowGroupOpened: this._onRowGroupOpened,
                newColumnsLoaded: this._onNewColumnsLoaded,
            });
        });
        this._providerUnsubscribes = [
            //only a grouped provider has children to run out of
            this._provider.addEventListener('onNestedProviderPagingLimitReached', this._onNestedProviderPagingLimitReached),
            this._provider.addEventListener('onNewDataLoaded', this._onNewDataLoaded),
        ];
        this._addHooks();
    }

    /** What this module has to say about what the grid draws, in the order the grid asks. */
    private _addHooks(): void {
        const cells = this._gridServices.get('cells');
        const columnHeaders = this._gridServices.get('columns').headers;
        this._gridServices.get('grid').hooks.agGridOptions.add(result => result.options.groupDisplayType = 'custom', GRID_MODULE_PRIORITY.grouping);
        this._gridServices.get('columns').hooks.columnDefinitions.add(this._onColumnDefinitions, GRID_MODULE_PRIORITY.grouping);
        cells.hooks.row.add(this._onCellRow, GRID_MODULE_PRIORITY.grouping);
        cells.hooks.control.add(this._onCellControl, GRID_MODULE_PRIORITY.grouping);
        cells.hooks.theme.add(this._onCellTheme, GRID_MODULE_CELL_THEME_PRIORITY.grouping);
        //locks come with the editing module, which may load after this one
        this._gridServices.get('grid').modules.observe('editing', editing => {
            editing.locks.hooks.cell.add(this._onLock, GRID_MODULE_PRIORITY.grouping);
        });
        //listed in the column menu after sorting and filtering
        columnHeaders.hooks.menuSections.add(this._onMenuSection, GRID_MODULE_PRIORITY.grouping);
        columnHeaders.hooks.adornments.add(this._onColumnHeaderAdornments, GRID_MODULE_PRIORITY.grouping);
        this._gridServices.get('grid').modules.observe('rowSelection', selection => {
            selection.hooks.selectRecords.add(this._onSelectRecords, GRID_MODULE_PRIORITY.grouping);
            selection.hooks.selectionState.add(this._onSelectionState, GRID_MODULE_PRIORITY.grouping);
        });
    }

    /** Loads the groups a selection adds before it is written. */
    private _onSelectRecords: GridSelectRecordsHook = async (selection, parameters) => {
        const { provider } = parameters;
        const previousRecordIds = new Set(provider.getSelectedRecordIds({ includeGroupRecordIds: true, includeChildrenRecordIds: false }));
        const recordsMap = provider.getRecordsMap();
        const addedRecords = selection.recordIds
            .filter(recordId => !previousRecordIds.has(recordId))
            .map(recordId => recordsMap[recordId])
            .filter((record): record is IRecord => !!record);
        if (addedRecords.length === 0) {
            return;
        }
        const size = this._getSelectionSize(provider, selection.recordIds, previousRecordIds);
        //the provider selects a loaded group without fetching
        if (!await this._loadGroups(this._getUnloadedGroups(addedRecords), size)) {
            selection.isCancelled = true;
            void this._showAlert(this._labels.get('gridGrouping.selectionGroupLimitMessage', { max: this._formatInteger(this._settings.maxSelectionGroupLoads!) }));
            return;
        }
        if (addedRecords.some(record => this._isGroupPartlyLoaded(record))) {
            selection.isCancelled = true;
            void this._showAlert(this._labels.get('gridGrouping.selectionPartlyLoadedMessage', { max: this._formatInteger(CHILD_LIMIT) }));
        }
    };

    /** A group with some of its records selected reads as partly selected. */
    private _onSelectionState: GridSelectionStateHook = (result, context) => {
        const childDataProvider = context.record.getDataProvider().getGroupedRecordDataProvider(context.record.getRecordId());
        if (result.state !== 'checked' && childDataProvider && childDataProvider.getSelectedRecordIds().length > 0) {
            result.state = 'indeterminate';
        }
    };

    /** How many records the whole grid holds selected once the ids are written to the provider. */
    private _getSelectionSize(provider: IDataProvider, recordIds: string[], previousRecordIds: Set<string>): number | undefined {
        const recordsMap = provider.getRecordsMap();
        const nextRecordIds = new Set(recordIds);
        const elsewhere = this._provider.getSelectedRecordIds().length - provider.getSelectedRecordIds().length;
        //a write keeps what is picked inside a group it neither adds nor drops
        const keptInGroups = provider.getGroupedRecordDataProviders()
            .filter(childProvider => !nextRecordIds.has(childProvider.getParentRecordId()) && !previousRecordIds.has(childProvider.getParentRecordId()))
            .reduce((total, childProvider) => total + childProvider.getSelectedRecordIds().length, 0);
        const written = sumSizes(recordIds.map(recordId => {
            const record = recordsMap[recordId];
            return record && isGroupRecord(record) ? this._getGroupSize(record) : 1;
        }));
        return written === undefined ? undefined : elsewhere + keptInGroups + written;
    }

    /** How many records a group holds, from its count or from its loaded records. */
    private _getGroupSize(group: IRecord): number | undefined {
        const columnName = this._getRowGroupBys(group)[0]?.columnName;
        const count = columnName ? this.getGroupedCount(group, columnName) : undefined;
        if (count !== undefined) {
            return count;
        }
        const children = group.getDataProvider().getGroupedRecordDataProvider(group.getRecordId())?.getRecords() ?? [];
        if (children.length === 0) {
            return undefined;
        }
        return sumSizes(children.map(child => isGroupRecord(child) ? this._getGroupSize(child) : 1));
    }

    /** Whether a group has records past the page it loads. */
    private _isGroupPartlyLoaded(record: IRecord): boolean {
        const childProvider = isGroupRecord(record) ? record.getDataProvider().getGroupedRecordDataProvider(record.getRecordId()) : undefined;
        if (!childProvider) {
            return false;
        }
        return childProvider.getPaging().hasNextPage || childProvider.getRecords().some(child => this._isGroupPartlyLoaded(child));
    }

    /** The unloaded groups among the records, and under the loaded groups among them. */
    private _getUnloadedGroups(records: IRecord[]): IRecord[] {
        return records.filter(isGroupRecord).flatMap(group => {
            const children = group.getDataProvider().getGroupedRecordDataProvider(group.getRecordId())?.getRecords() ?? [];
            return children.length === 0 ? [group] : this._getUnloadedGroups(children);
        });
    }

    /** Loads the groups' records a level at a time; `false` once past the limit. */
    private async _loadGroups(groups: IRecord[], size: number | undefined): Promise<boolean> {
        if (groups.length === 0) {
            return true;
        }
        const formattedSize = size === undefined ? undefined : this._gridServices.get('pcfContext').formatting.formatInteger(size);
        const message = formattedSize === undefined
            ? this._labels.get('gridGrouping.selectionLoadingMessage')
            : this._labels.get('gridGrouping.selectionLoadingCountMessage', { count: formattedSize });
        const hideLoading = this._gridServices.get('grid').loading.show(message);
        try {
            let pendingGroups = groups;
            let loadCount = 0;
            while (pendingGroups.length > 0) {
                loadCount += pendingGroups.length;
                if (this._settings.maxSelectionGroupLoads !== undefined && loadCount > this._settings.maxSelectionGroupLoads) {
                    return false;
                }
                const nextGroups: IRecord[] = [];
                for (let index = 0; index < pendingGroups.length; index += CONCURRENT_GROUP_LOADS) {
                    const loadedRecords = await Promise.all(pendingGroups.slice(index, index + CONCURRENT_GROUP_LOADS).map(loadGroupRecords));
                    nextGroups.push(...loadedRecords.flat().filter(isUnloadedGroup));
                }
                pendingGroups = nextGroups;
            }
            return true;
        }
        finally {
            hideLoading();
        }
    }

    private async _showAlert(text: string): Promise<void> {
        await this._gridServices.get('pcfContext').navigation.openAlertDialog({ text });
    }

    private _formatInteger(value: number): string {
        return this._gridServices.get('pcfContext').formatting.formatInteger(value);
    }

    public isColumnGrouped(column: IColumn): boolean {
        return !!column.grouping?.isGrouped;
    }

    public canGroupColumn(column: IColumn): boolean {
        return this._settings.enableUserGrouping
            && !!column.metadata?.CanBeGrouped
            && column.dataType !== DataTypes.MultiSelectOptionSet;
    }

    public isGroupRow(node: IRowNode<IRecord>): boolean {
        return !!node.data && isGroupRecord(node.data);
    }

    public getGroupedValueColumnName(record: IRecord, columnName: string): string {
        const alias = this._provider.getColumnsMap()[columnName]?.grouping?.alias;
        return alias && record.getDataProvider().getColumnsMap()[alias] ? alias : columnName;
    }

    public getGroupedCount(record: IRecord, columnName: string): number | undefined {
        const aggregation = this._provider.getColumnsMap()[columnName]?.aggregation;
        if ((aggregation?.aggregationFunction !== 'count' && aggregation?.aggregationFunction !== 'countcolumn') || !aggregation.alias) {
            return undefined;
        }
        const count = record.getValue(aggregation.alias);
        return count == null ? undefined : Number(count);
    }

    public isColumnExpandable(record: IRecord, columnName: string): boolean {
        return this._getRowGroupBys(record)[0]?.columnName === columnName;
    }

    public isRowGroupedBy(record: IRecord, columnName: string): boolean {
        return this._getRowGroupBys(record).some(groupBy => groupBy.columnName === columnName);
    }

    //a nested grouping's rows stand for its first group-by only
    private _getRowGroupBys(record: IRecord): IGroupByMetadata[] {
        const provider = record.getDataProvider();
        const columnsMap = provider.getColumnsMap();
        const groupBys = provider.grouping.getGroupBys()
            .sort((left, right) => (columnsMap[left.columnName]?.order ?? 0) - (columnsMap[right.columnName]?.order ?? 0));
        return this._isFlat() ? groupBys : groupBys.slice(0, 1);
    }

    private _isFlat(): boolean {
        return this._provider.getProperty('groupingType') === 'flat';
    }

    public getExpandedLevel(): number {
        //a level deeper than the grouping now has reads as the deepest there is
        return Math.min(this._expandedLevel, this.getDeepestLevel());
    }

    public getDeepestLevel(): number {
        const groupByCount = this._provider.grouping.getGroupBys().length;
        return this._isFlat() ? Math.min(groupByCount, 1) - 1 : groupByCount - 1;
    }

    public setExpandedLevel(level: number): void {
        this._expandedLevel = Math.min(Math.max(level, -1), this.getDeepestLevel());
        this._toggledGroups.clear();
        this._saveState();
        this._gridServices.find('gridApi')?.resetRowGroupExpansion();
    }

    public toggleGroup(node: IRowNode<IRecord>): void {
        this._gridServices.get('gridApi').setRowNodeExpanded(node, !node.expanded);
    }

    private _onRowGroupOpened = (event: RowGroupOpenedEvent<IRecord>): void => {
        const rowId = event.node.id;
        if (!rowId) {
            return;
        }
        if (event.expanded === this._isOpenAtLevel(event.node)) {
            this._toggledGroups.delete(rowId);
        }
        else {
            this._toggledGroups.set(rowId, event.expanded);
        }
        this._saveState();
    };

    private _saveState(): void {
        this._gridServices.get('state').set<IGroupingState>(GROUPING_STATE_KEY, {
            expandedLevel: this._expandedLevel,
            toggledGroups: Object.fromEntries(this._toggledGroups),
        });
    }

    public toggleColumnGroup(columnName: string): void {
        const provider = this._provider;
        (provider as IInternalDataProvider).executeWithUnsavedChangesBlocker(() => {
            const column = provider.getColumnsMap()[columnName]!;
            if (column.grouping?.isGrouped) {
                this._grouping.ungroupColumn(column.grouping.alias!);
            }
            else {
                this._grouping.groupColumn(column.name);
            }
            provider.refresh();
        });
    }

    /** Moves grouped columns to the front. */
    private _onColumnDefinitions = (columnDefs: ColDef<IRecord>[]): void => {
        const columnsMap = this._provider.getColumnsMap();
        const isGrouped = (colDef: ColDef<IRecord>): boolean => !!columnsMap[colDef.colId ?? colDef.field ?? '']?.grouping?.isGrouped;
        for (const colDef of columnDefs.filter(isGrouped)) {
            const columnName = colDef.colId ?? colDef.field!;
            colDef.valueGetter = params => this._getGroupedValue(params.data, columnName);
            colDef.valueFormatter = params => this._getGroupedFormattedValue(params.data, columnName);
            //a group's value is not edited in place
            colDef.context = { ...colDef.context, oneClickEdit: false, widthOffset: GROUPED_COLUMN_WIDTH_OFFSET };
        }
        for (const colDef of columnDefs.filter(colDef => !!columnsMap[colDef.colId ?? colDef.field ?? ''])) {
            this._applyGroupRowRenderer(colDef, columnsMap[colDef.colId ?? colDef.field!]);
            this._rowModelGrouping?.applyColumnDefinition(colDef, isGrouped(colDef));
        }
        //grouped columns first so the hierarchy reads left to right
        columnDefs.sort((left, right) => Number(isGrouped(right)) - Number(isGrouped(left)));
        //nothing to open while nothing is grouped
        if (columnDefs.some(isGrouped)) {
            columnDefs.push(this._gridServices.get('columns').createUnboundColDef({
                colId: GROUP_EXPANSION_COLUMN_KEY,
                width: 60,
                lockPinned: true,
                //locked, not just pinned: nothing may sort or reorder this out of the front
                lockPosition: 'left',
                resizable: false,
                sortable: false,
                pinned: 'left',
                suppressSizeToFit: true,
                suppressMovable: true,
                headerComponent: GroupExpansionHeader,
            }));
        }
    };

    //matches what _applyGroupRowRenderer draws
    private _onCellRow = (result: IGridCellRowResult, parameters: { record: IRecord; columnName: string }): void => {
        const { record, columnName } = parameters;
        //a column of the grid's own, like the inline ribbon's, is on a group row too
        if (isGroupRecord(record)) {
            result.row = 'group';
            result.valueColumnName = this.isRowGroupedBy(record, columnName) ? this.getGroupedValueColumnName(record, columnName) : undefined;
            return;
        }
        const column = this._provider.getColumnsMap()[columnName];
        //a grouped column's value lives in the group rows above the record
        if (column && this.isColumnGrouped(column)) {
            result.valueColumnName = undefined;
        }
    };

    //the primary column links to the row's own record, and a group is none
    private _onCellControl: GridControlHook = (result, { row }) => {
        if (row === 'group' && result.control.parameters.IsPrimaryColumn?.raw) {
            result.control.parameters.EnableNavigation = { raw: false, type: DataTypes.TwoOptions };
        }
    };

    /** Styles a group row as the heading of what it holds. */
    private _onCellTheme = (builder: ThemeBuilder, parameters: { record: IRecord; columnName: string }): void => {
        //unstyled until something is grouped
        if (this._provider.grouping.getGroupBys().length === 0) {
            return;
        }
        if (isGroupRecord(parameters.record)) {
            builder.colors.background = this._gridTheme.palette.neutralLighterAlt;
            builder.edit('grouping|groupRow', result => { result.fonts.medium.fontWeight = FontWeights.semibold; });
            return;
        }
        //a record sits on the grid's own surface
        builder.colors.background = this._gridTheme.semanticColors.bodyBackground;
    };

    /** A group row holds no record's value to edit. */
    //per cell: locking the group record would draw its row muted
    private _onLock: GridCellLockHook = (result, { record }) => {
        if (isGroupRecord(record)) {
            result.isLocked = true;
        }
    };

    /** The grouping icon on a column the rows are grouped by. */
    private _onColumnHeaderAdornments = (adornments: IColumnHeaderAdornment[], header: IGridColumnHeader): void => {
        const column = header.getColumn();
        if (!column || !this.isColumnGrouped(column)) {
            return;
        }
        adornments.push({
            key: 'grouping',
            placement: 'prefix',
            title: this._labels.get('gridGrouping.headerTitle'),
            onRender: () => ({ ...GridGroupingIconComponents, ...this.components.groupingIcon }).onRenderIcon(),
        });
    };

    /** What a column's menu offers: grouping by it, or ungrouping it. */
    private _onMenuSection = (sections: IColumnMenuSection[], header: IGridColumnHeader): void => {
        const column = header.getColumn();
        if (!column || !this.canGroupColumn(column)) {
            return;
        }
        const isGrouped = this.isColumnGrouped(column);
        sections.push({
            key: 'grouping',
            title: this._labels.get('gridGrouping.menuSection'),
            commands: [{
                key: 'group',
                text: this._labels.get(isGrouped ? 'gridGrouping.ungroup' : 'gridGrouping.group'),
                iconName: isGrouped ? 'ViewList' : 'GroupList',
                onExecute: () => this.toggleColumnGroup(column.name),
            }],
        });
    };

    //the provider outlives the grid
    public destroy(): void {
        this._providerUnsubscribes.forEach(unsubscribe => unsubscribe());
    }

    private _onNewColumnsLoaded = (event: { api: GridApi<IRecord> }): void => this._pinGroupedColumns(event.api);

    //the api fires a pin event, which has AG Grid unpin what does not fit
    private _pinGroupedColumns(gridApi: GridApi<IRecord>): void {
        if (!this._settings.pinGroupedColumns) {
            return;
        }
        const groupedNames = new Set(this._provider.getColumns()
            .filter(column => column.grouping?.isGrouped && gridApi.getColumn(column.name))
            .map(column => column.name));
        const newlyGrouped = [...groupedNames].filter(name => !this._pinnedColumnNames.has(name));
        const noLongerGrouped = [...this._pinnedColumnNames].filter(name => !groupedNames.has(name) && gridApi.getColumn(name));
        this._pinnedColumnNames = groupedNames;
        if (noLongerGrouped.length > 0) {
            gridApi.setColumnsPinned(noLongerGrouped, null);
        }
        if (newlyGrouped.length > 0) {
            gridApi.setColumnsPinned(newlyGrouped, 'left');
        }
    }

    //each new load reports the child limit again
    private _onNewDataLoaded = (): void => {
        this._hasReportedChildLimit = false;
    };

    /** Says once per load that a group had more children than were loaded. */
    private _onNestedProviderPagingLimitReached = (): void => {
        if (this._hasReportedChildLimit) {
            return;
        }
        this._hasReportedChildLimit = true;
        this._gridServices.get('pcfContext').navigation.openErrorDialog({
            message: this._labels.get('gridGrouping.maximumGroupChildrenLimitReached', {
                maxGroupChildren: this._gridServices.get('pcfContext').formatting.formatInteger(CHILD_LIMIT),
            }),
        });
    };

    /** What a row draws in a column while the grid is grouped: the group's value, or nothing. */
    private _applyGroupRowRenderer(colDef: ColDef<IRecord>, column: IColumn): void {
        const cellRendererSelector = colDef.cellRendererSelector;
        colDef.cellRendererSelector = params => {
            if (!params.data || !this.isGroupRow(params.node)) {
                //a grouped column's value lives in the group rows above the record
                return this.isColumnGrouped(column) ? { component: CellEmptyRenderer } : cellRendererSelector?.(params);
            }
            return this.isRowGroupedBy(params.data, column.name) ? { component: GroupCell } : { component: CellEmptyRenderer };
        };
    }

    /** The value a row holds for a grouped column. */
    private _getGroupedValue(record: IRecord | undefined, columnName: string): any {
        return record ? record.getValue(this.getGroupedValueColumnName(record, columnName)) : null;
    }

    private _getGroupedFormattedValue(record: IRecord | undefined, columnName: string): string {
        return record ? record.getFormattedValue(this.getGroupedValueColumnName(record, columnName)) ?? '' : '';
    }

    private _isGroupOpenByDefault = (node: IRowNode<IRecord>): boolean => (node.id ? this._toggledGroups.get(node.id) : undefined) ?? this._isOpenAtLevel(node);

    private _isOpenAtLevel(node: IRowNode<IRecord>): boolean {
        return node.level <= this._expandedLevel;
    }

    public get components(): IGridGroupingComponents {
        return this._services.get('components');
    }

    private get _labels(): LabelsOf<typeof GRID_GROUPING_LABELS> {
        return this._services.get('gridServices').get('labels').getLabels(GRID_GROUPING_LABELS);
    }

    private get _gridServices() {
        return this._services.get('gridServices');
    }

    private get _provider() {
        return this._gridServices.get('provider');
    }

    private get _gridTheme() {
        return this._gridServices.get('theme');
    }
}

//a record's summarization type is its provider's, which a record loaded before grouping shares
const isGroupRecord = (record: IRecord): boolean => record.getRecordId().startsWith(DataProvider.CONST.GROUP_PREFIX);

/** A group whose own records have not been loaded yet. */
const isUnloadedGroup = (record: IRecord | undefined): record is IRecord =>
    !!record
    && isGroupRecord(record)
    && !record.getDataProvider().getGroupedRecordDataProvider(record.getRecordId())?.getRecords().length;

/** The sum of the sizes, or `undefined` where one of them is unknown. */
const sumSizes = (sizes: (number | undefined)[]): number | undefined =>
    sizes.reduce<number | undefined>((total, size) => total === undefined || size === undefined ? undefined : total + size, 0);

/** Loads a group's own records, or none where the load fails. */
const loadGroupRecords = async (group: IRecord): Promise<IRecord[]> => {
    const childProvider = group.getDataProvider().createGroupedRecordDataProvider(group);
    try {
        return await childProvider.refresh();
    }
    catch {
        return [];
    }
};
