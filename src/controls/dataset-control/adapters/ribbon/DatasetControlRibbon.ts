import { HOOK_PRIORITY, HookRegistry, IServiceRegistry, ServiceRegistry } from "@core";
import type { IDataProvider, IInternalDataProvider } from "@talxis/client-libraries";
import type { IRibbon, IRibbonCommand, IRibbonHooks, RibbonCommandsHook } from "@controls/ribbon";
import type { IDatasetControl } from "../../runtime/interfaces";
import { RIBBON_LABELS } from "./labels";

/** The ids of the commands `DatasetControl.Ribbon` adds of its own. */
export const DATASET_CONTROL_RIBBON_COMMAND_IDS = {
    save: 'save',
    discard: 'discard',
    refresh: 'refresh',
} as const;

export interface IDatasetControlRibbonParameters {
    datasetControl: IDatasetControl;
}

/** What a drawn `DatasetControl.Ribbon` hands the control's ribbon. */
export interface IDatasetControlRibbonAdapterParameters {
    /** Adds Refresh, which asks first when there are unsaved changes; defaults to `true`. */
    enableRefresh?: boolean;
    /** Adds Save while there are unsaved changes; defaults to `true`. */
    enableSave?: boolean;
    /** Adds Discard changes while there are unsaved changes; defaults to `true`. */
    enableDiscard?: boolean;
}

/** What reaches the control's ribbon after it is built. */
export interface IDatasetControlRibbonServiceMap {
    /** The ribbon `DatasetControl.Ribbon` draws. */
    ribbon: IRibbon;
    /** The drawn adapter's latest parameters. */
    parameters: () => IDatasetControlRibbonAdapterParameters;
}

/** The control's ribbon: its own commands and hooks, applied to the drawn ribbon on every load. */
export interface IDatasetControlRibbon {
    readonly hooks: IRibbonHooks;
    readonly services: IServiceRegistry<IDatasetControlRibbonServiceMap>;
    /** Loads the drawn ribbon's commands again; resolves at once while none is drawn. */
    reload(): Promise<void>;
}

const NO_PARAMETERS: IDatasetControlRibbonAdapterParameters = {};

export class DatasetControlRibbon implements IDatasetControlRibbon {
    public readonly hooks = {
        commands: new HookRegistry<RibbonCommandsHook>(),
    };
    public readonly services = new ServiceRegistry<IDatasetControlRibbonServiceMap>();
    private _datasetControl: IDatasetControl;
    private _wasDirty = false;

    constructor(parameters: IDatasetControlRibbonParameters) {
        this._datasetControl = parameters.datasetControl;
        this._datasetControl.services.observe('provider', this._attachProvider);
        this.services.observe('ribbon', this._attachRibbon);
    }

    public async reload(): Promise<void> {
        await this.services.find('ribbon')?.reload();
    }

    private get _provider(): IInternalDataProvider {
        return this._datasetControl.provider as IInternalDataProvider;
    }

    private get _parameters(): IDatasetControlRibbonAdapterParameters {
        return this.services.find('parameters')?.() ?? NO_PARAMETERS;
    }

    private _addCommands = (commands: IRibbonCommand[]): void => {
        const parameters = this._parameters;
        const labels = this._datasetControl.getLabels(RIBBON_LABELS);
        const ownCommands: IRibbonCommand[] = [];
        this._wasDirty = this._provider.isDirty();
        if (parameters.enableSave !== false && this._wasDirty) {
            ownCommands.push({ id: DATASET_CONTROL_RIBBON_COMMAND_IDS.save, label: labels.get('ribbon.save'), icon: { name: 'Save' }, onExecute: () => this._save() });
        }
        if (parameters.enableDiscard !== false && this._wasDirty) {
            ownCommands.push({ id: DATASET_CONTROL_RIBBON_COMMAND_IDS.discard, label: labels.get('ribbon.discard'), icon: { name: 'Undo' }, onExecute: () => this._provider.clearChanges() });
        }
        if (parameters.enableRefresh !== false) {
            ownCommands.push({ id: DATASET_CONTROL_RIBBON_COMMAND_IDS.refresh, label: labels.get('ribbon.refresh'), icon: { name: 'Refresh' }, onExecute: () => this._refresh() });
        }
        commands.unshift(...ownCommands);
        this.hooks.commands.apply(commands);
    };

    private async _save(): Promise<void> {
        await this._provider.save();
    }

    private async _refresh(): Promise<void> {
        await this._provider.executeWithUnsavedChangesBlocker(() => this._provider.refresh());
    }

    private _attachRibbon = (ribbon: IRibbon): (() => void) => ribbon.hooks.commands.add(this._addCommands, HOOK_PRIORITY.core);

    private _attachProvider = (provider: IDataProvider): (() => void) => {
        const unsubscribes = [
            provider.addEventListener('onRecordsSelected', this._onRecordsSelected),
            provider.addEventListener('onRecordColumnValueChanged', this._onDirtyStateChanged),
            provider.addEventListener('onAfterSaved', this._onDirtyStateChanged),
            provider.addEventListener('onAfterRecordSaved', this._onDirtyStateChanged),
            provider.addEventListener('onNewDataLoaded', this._onDirtyStateChanged),
        ];
        return () => unsubscribes.forEach(unsubscribe => unsubscribe());
    };

    private _onRecordsSelected = (): void => {
        this.reload();
    };

    //only when Save and Discard appear or go, so typing does not reload the ribbon
    private _onDirtyStateChanged = (): void => {
        const parameters = this._parameters;
        if ((parameters.enableSave !== false || parameters.enableDiscard !== false) && this._provider.isDirty() !== this._wasDirty) {
            this.reload();
        }
    };
}
