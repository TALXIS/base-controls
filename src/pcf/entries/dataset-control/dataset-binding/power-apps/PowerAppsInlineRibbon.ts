import { getIcon } from '@fluentui/react';
import type { IUiCommand } from '@ui/slots';
import { DataProvider, ICommand, IRecord } from '@talxis/client-libraries';
import type { GridCellCommandsHook, GridCellLoadingHook, GridCellRow, IGrid, IGridColDef, IGridModule } from '@controls/grid';

//overridable through the view's `colDefs`
const INLINE_RIBBON_COLUMN_KEY = 'inlineRibbon';

//Dataverse's ribbon icon names that Fluent knows under another name
const FLUENT_ICON_NAMES: Record<string, string> = {
    Activate: 'ActivateOrders',
    DeActivate: 'DeactivateOrders',
    ExportToExcel: 'ExcelDocument',
    ConnectionToOther: 'Assign',
    EmailLink: 'Link',
    Flows: 'Dataflows',
    RunReport: 'CRMReport',
    Report: 'CRMReport',
    Remove: 'Delete',
    WordTemplates: 'WordDocument',
    DocumentTemplates: 'ExcelDocument',
    New: 'Add',
};

const WEB_RESOURCE_PREFIX = '$webresource:';

//how long a row that is only hovered waits before the host is asked
const HOVER_DELAY_MS = 200;

//the host fills it in with the table's plural name before drawing its own bar
const COLLECTION_NAME_MARKER = '{EntityLogicalNameCollectionMarker}';

export interface IPowerAppsInlineRibbonParameters {
    /** The buttons a highlighted row shows, by `commandButtonId`. */
    commandButtonIds: string[];
    /** The column whose cells show the buttons; a column of their own when left out. */
    columnName?: string;
    /** Asks the host for its commands on the records, as if they were selected. */
    getRecordCommands: (recordIds: string[], commandButtonIds: string[]) => Promise<ICommand[]>;
}

declare module '@controls/grid/interfaces' {
    interface IGridModuleMap {
        /** The host's commands in the rows. */
        powerAppsInlineRibbon: PowerAppsInlineRibbon;
    }
}

/** Builds the module that shows the host's commands in the rows. */
export const createPowerAppsInlineRibbonModule = (parameters: IPowerAppsInlineRibbonParameters): IGridModule<'powerAppsInlineRibbon'> => ({
    name: 'powerAppsInlineRibbon',
    onLoad: grid => new PowerAppsInlineRibbon(grid, parameters),
    onDestroy: ribbon => ribbon.destroy(),
});

interface IRecordCommands {
    /** The records the commands act on. */
    recordIds: string[];
    /** Unset while the host is asked. */
    commands?: ICommand[];
    isExecuting?: boolean;
}

/** The host's commands as buttons in a row, for its record or a group's selected records. */
export class PowerAppsInlineRibbon {
    private _grid: IGrid;
    private _commandButtonIds: string[];
    private _columnName: string;
    private _getRecordCommands: IPowerAppsInlineRibbonParameters['getRecordCommands'];
    private _recordCommands = new Map<string, IRecordCommands>();
    //the rows to redraw at the end of the current task; every row's when `all`
    private _pendingRender?: Set<string> | 'all';
    private _hoverTimeouts = new Map<string, ReturnType<typeof setTimeout>>();
    private _removers: (() => void)[];

    constructor(grid: IGrid, parameters: IPowerAppsInlineRibbonParameters) {
        this._grid = grid;
        this._commandButtonIds = parameters.commandButtonIds;
        this._columnName = parameters.columnName ?? INLINE_RIBBON_COLUMN_KEY;
        this._getRecordCommands = parameters.getRecordCommands;
        const cells = this._grid.services.get('cells');
        const provider = this._grid.services.get('provider');
        this._removers = [
            cells.hooks.commands.add(this._onCellCommands),
            provider.addEventListener('onRecordColumnValueChanged', record => this._forgetRecord(record.getRecordId())),
            provider.addEventListener('onAfterRecordSaved', result => this._forgetRecord(result.recordId)),
            provider.addEventListener('onAfterRecordsDeleted', () => this._forgetAll()),
            //a group row acts on the records selected under it
            provider.addEventListener('onRecordsSelected', () => this._render(this._getDrawnGroupRecordIds())),
            provider.addEventListener('onNewDataLoaded', () => this._recordCommands.clear()),
        ];
        if (!parameters.columnName) {
            this._removers.push(
                cells.hooks.loading.add(this._onCellLoading),
                this._grid.services.get('columns').hooks.columnDefinitions.add(this._onColumnDefinitions),
            );
        }
    }

    public destroy(): void {
        this._removers.forEach(remove => remove());
        this._hoverTimeouts.forEach(timeout => clearTimeout(timeout));
    }

    private _onColumnDefinitions = (columnDefs: IGridColDef[]): void => {
        columnDefs.push(this._grid.services.get('columns').createUnboundColDef({
            colId: INLINE_RIBBON_COLUMN_KEY,
            width: 320,
            pinned: 'right',
            sortable: false,
        }));
    };

    private _onCellLoading: GridCellLoadingHook = (result, { record, columnName }) => {
        const recordCommands = this._recordCommands.get(record.getRecordId());
        if (columnName === this._columnName && recordCommands && !recordCommands.commands) {
            result.isLoading = true;
        }
    };

    //runs only for highlighted rows, so only those are asked for
    private _onCellCommands: GridCellCommandsHook = (result, { record, columnName, row }) => {
        if (columnName !== this._columnName) {
            return;
        }
        const recordIds = this._getCommandRecordIds(record, row);
        if (recordIds.length === 0) {
            return;
        }
        const cachedCommands = this._recordCommands.get(record.getRecordId());
        if (cachedCommands && isSameRecordIds(cachedCommands.recordIds, recordIds)) {
            result.commands.push(...this._getCommands(record, cachedCommands));
        }
        else if (this._isSelected(record)) {
            result.commands.push(...this._getCommands(record, this._load(record, recordIds)));
        }
        else {
            this._loadOnceHovered(record, row);
        }
    };

    private _isSelected(record: IRecord): boolean {
        return record.getDataProvider().getSelectedRecordIds({ includeGroupRecordIds: true, includeChildrenRecordIds: false }).includes(record.getRecordId());
    }

    //a row the pointer only passes over is never asked for
    private _loadOnceHovered(record: IRecord, row: GridCellRow): void {
        const recordId = record.getRecordId();
        if (!this._hoverTimeouts.has(recordId)) {
            this._hoverTimeouts.set(recordId, setTimeout(() => this._onHoverSettled(record, row), HOVER_DELAY_MS));
        }
    }

    private _onHoverSettled(record: IRecord, row: GridCellRow): void {
        this._hoverTimeouts.delete(record.getRecordId());
        const recordIds = this._getCommandRecordIds(record, row);
        if (recordIds.length > 0 && this._grid.services.get('rows').isHighlighted(record)) {
            this._load(record, recordIds);
        }
    }

    private _getCommands(record: IRecord, recordCommands: IRecordCommands): IUiCommand[] {
        return (recordCommands.commands ?? [])
            .filter(command => command.shouldBeVisible)
            .map(command => this._toCommand(command, record, recordCommands));
    }

    //a group row acts on the records selected under it, a total row on none
    private _getCommandRecordIds(record: IRecord, row: GridCellRow): string[] {
        switch (row) {
            case 'record':
                return [record.getRecordId()];
            case 'group': {
                const group = record.getDataProvider().getGroupedRecordDataProviders().find(child => child.getParentRecordId() === record.getRecordId());
                return group?.getSelectedRecordIds() ?? [];
            }
            default:
                return [];
        }
    }

    private _load(record: IRecord, recordIds: string[]): IRecordCommands {
        const recordCommands: IRecordCommands = { recordIds };
        this._recordCommands.set(record.getRecordId(), recordCommands);
        void this._retrieve(record, recordIds, recordCommands);
        this._render([record.getRecordId()]);
        return recordCommands;
    }

    private async _retrieve(record: IRecord, recordIds: string[], recordCommands: IRecordCommands): Promise<void> {
        try {
            recordCommands.commands = await this._getRecordCommands(recordIds, this._commandButtonIds);
        }
        catch (error) {
            recordCommands.commands = [];
            console.error(error);
        }
        if (this._recordCommands.get(record.getRecordId()) === recordCommands) {
            this._render([record.getRecordId()]);
        }
    }

    private _toCommand(command: ICommand, record: IRecord, recordCommands: IRecordCommands): IUiCommand {
        const children: ICommand[] = (command.children ?? []).filter((child: ICommand) => child.shouldBeVisible);
        return {
            key: command.commandButtonId,
            text: this._fillMarkers(command.label) ?? '',
            title: this._fillMarkers(command.tooltip),
            disabled: !command.canExecute || recordCommands.isExecuting,
            ...getCommandIcon(command.icon),
            commands: children.length > 0 ? children.map(child => this._toCommand(child, record, recordCommands)) : undefined,
            onExecute: children.length > 0 ? undefined : () => void this._execute(command, record, recordCommands),
        };
    }

    private _fillMarkers(text: string | undefined): string | undefined {
        const collectionName = this._grid.services.get('provider').getMetadata()?.DisplayCollectionName;
        return collectionName ? text?.split(COLLECTION_NAME_MARKER).join(collectionName) : text;
    }

    private async _execute(command: ICommand, record: IRecord, recordCommands: IRecordCommands): Promise<void> {
        recordCommands.isExecuting = true;
        this._render([record.getRecordId()]);
        try {
            await command.execute();
        }
        finally {
            this._recordCommands.delete(record.getRecordId());
            this._render([record.getRecordId()]);
        }
    }

    private _forgetGroups(): void {
        for (const recordId of this._recordCommands.keys()) {
            if (isGroupRecordId(recordId)) {
                this._recordCommands.delete(recordId);
            }
        }
        this._render(this._getDrawnGroupRecordIds());
    }

    //a group row acts on its records, the changed one among them
    private _forgetRecord(recordId: string): void {
        this._recordCommands.delete(recordId);
        this._forgetGroups();
        this._render([recordId]);
    }

    private _forgetAll(): void {
        this._recordCommands.clear();
        this._render();
    }

    private _getDrawnGroupRecordIds(): string[] {
        return this._grid.services.get('cells').getCells()
            .filter(cell => cell.getColumnName() === this._columnName)
            .map(cell => cell.getRecord().getRecordId())
            .filter(isGroupRecordId);
    }

    /** Redraws the rows' commands once the current task is done, or every row's when none are named. */
    private _render(recordIds?: string[]): void {
        const isScheduled = this._pendingRender !== undefined;
        if (!recordIds || this._pendingRender === 'all') {
            this._pendingRender = 'all';
        }
        else {
            this._pendingRender ??= new Set();
            recordIds.forEach(recordId => (this._pendingRender as Set<string>).add(recordId));
        }
        //a hook may ask while the cell draws
        if (!isScheduled) {
            queueMicrotask(this._onFlushRender);
        }
    }

    private _onFlushRender = (): void => {
        const pendingRender = this._pendingRender;
        this._pendingRender = undefined;
        this._grid.services.get('cells').render({
            columnNames: [this._columnName],
            recordIds: pendingRender === 'all' ? undefined : [...pendingRender ?? []],
        });
    };
}

const isGroupRecordId = (recordId: string): boolean => recordId.startsWith(DataProvider.CONST.GROUP_PREFIX);

const isSameRecordIds = (left: string[], right: string[]): boolean => {
    const rightIds = new Set(right);
    return left.length === rightIds.size && left.every(recordId => rightIds.has(recordId));
};

const getCommandIcon = (icon?: string): Pick<IUiCommand, 'iconName' | 'iconUrl'> => {
    if (!icon) {
        return {};
    }
    if (icon.startsWith(WEB_RESOURCE_PREFIX)) {
        return { iconUrl: getWebResourceUrl(icon.slice(WEB_RESOURCE_PREFIX.length)) };
    }
    if (icon.startsWith('https://')) {
        return { iconUrl: icon };
    }
    const iconName = FLUENT_ICON_NAMES[icon] ?? icon;
    return { iconName: getIcon(iconName) ? iconName : 'Puzzle' };
};

//resolved against the document, since an isolated frame has no host of its own
const getWebResourceUrl = (name: string): string | undefined => {
    const path = window.Xrm?.Utility?.getGlobalContext().getWebResourceUrl(name);
    return path ? new URL(path, document.baseURI).href : undefined;
};
