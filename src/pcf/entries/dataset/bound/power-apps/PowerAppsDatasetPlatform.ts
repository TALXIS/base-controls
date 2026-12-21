import type { ICommand, IDataProvider } from '@talxis/client-libraries';
import type { IDatasetControl } from '@controls/dataset-control';
import { isHomePage, isNewForm } from '../../../base/PcfPage';
import type { IPcfDatasetView, PcfDatasetMetadata } from '../../shared/PcfDatasetConfig';
import { toFlag, withoutUnset } from '../../shared/PcfDatasetInputs';
import type { PcfBoundDatasetBindings } from '../PcfBoundDatasetBindings';
import type { IPcfBoundDatasetEntryInputs } from '../PcfBoundDatasetEntry';
import { PowerAppsDatasetBridge } from './PowerAppsDatasetBridge';

/** The host's view as the frame resolves it. */
export interface IPowerAppsDatasetConfig<TData = unknown> {
    view: IPcfDatasetView<TData>;
    metadata?: PcfDatasetMetadata;
}

export interface IPowerAppsDatasetPlatformParameters<TData, IInputs extends IPcfBoundDatasetEntryInputs> {
    context: ComponentFramework.Context<IInputs>;
    /** The entry's bindings, set to read the context it is given. */
    getBindings: (context: ComponentFramework.Context<IInputs>) => PcfBoundDatasetBindings<TData>;
}

/** A bound dataset PCF in Power Apps, kept on the host's data-set by the bridge. */
export class PowerAppsDatasetPlatform<TData, IInputs extends IPcfBoundDatasetEntryInputs> {
    public readonly kind = 'power-apps';
    private _context: ComponentFramework.Context<IInputs>;
    private _getBindings: IPowerAppsDatasetPlatformParameters<TData, IInputs>['getBindings'];
    private _bridge: PowerAppsDatasetBridge;
    private _hostQueryKey?: string;

    constructor(parameters: IPowerAppsDatasetPlatformParameters<TData, IInputs>) {
        this._context = parameters.context;
        this._getBindings = parameters.getBindings;
        this._bridge = new PowerAppsDatasetBridge({ context: parameters.context });
        this._getBindings(parameters.context);
    }

    public updateView(context: ComponentFramework.Context<IInputs>): void {
        this._context = context;
        this._getBindings(context);
        this._bridge.updateView(context);
        //before our own query reaches the host
        this._hostQueryKey ??= this._bridge.getQuery().key;
    }

    public destroy(): void {
        this._bridge.destroy();
    }

    /** The host's query as the PCF mounted; state kept for another one is only partly restored. */
    public get hostQueryKey(): string {
        return this._hostQueryKey!;
    }

    /** Keeps the host's dataset in step with a mount's provider, before it loads. */
    public attach(provider: IDataProvider): () => void {
        return this._bridge.attach(provider);
    }

    /** Asks the host for its commands on the records, as if they were selected. */
    public async getRecordCommands(recordIds: string[], commandButtonIds: string[]): Promise<ICommand[]> {
        return await this._bridge.getRecordCommands(recordIds, commandButtonIds);
    }

    public getHeight(context: ComponentFramework.Context<IInputs>): string | undefined {
        return isHomePage(context) ? '100%' : undefined;
    }

    public isUnavailable(context: ComponentFramework.Context<IInputs>): boolean {
        return isNewForm(context);
    }

    public async loadConfig(datasetControl: IDatasetControl<TData>): Promise<IPowerAppsDatasetConfig<TData>> {
        const query = this._bridge.getQuery();
        const { EnableEditColumns, EnablePagination, EnablePageSizeSwitcher, EnableRecordCount } = this._context.parameters;
        const parameters = withoutUnset({
            enableEditColumns: toFlag(EnableEditColumns?.raw),
            enablePagination: toFlag(EnablePagination?.raw),
            enablePageSizeSwitcher: toFlag(EnablePageSizeSwitcher?.raw),
            enableRecordCount: toFlag(EnableRecordCount?.raw),
        });
        const { view, metadata } = await this._getBindings(this._context).load(datasetControl, { id: query.viewId, name: query.title, columns: query.columns, parameters });
        return { view: { ...view, dataSource: query.fetchXml }, metadata };
    }
}
