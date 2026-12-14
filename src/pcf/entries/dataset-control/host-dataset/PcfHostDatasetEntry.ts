import type { IDataProvider } from '@talxis/client-libraries';
import type { IDatasetControl } from '@controls/dataset-control';
import { IPcfReactEntryUnavailableParameters, PcfReactEntry } from '../../root';
import { getPcfBindingScript, IPcfBindingEntryInputs, isNewForm, isPartEnabled } from '../PcfDatasetControlEntry';
import { IPcfDatasetBindingBody, PcfDatasetBinding } from './PcfDatasetBinding';
import type { IPcfDatasetBindingFrameConfig, IPcfDatasetBindingFrameProps, PcfDatasetBindingFrameHost } from './PcfDatasetBindingFrame';
import { IPowerAppsDatasetInputs, PowerAppsDatasetBridge } from './power-apps/PowerAppsDatasetBridge';

export interface IPcfDatasetBindingEntryInputs extends IPcfBindingEntryInputs, IPowerAppsDatasetInputs {
    /** JSON column definitions, laid over the host's columns by name. */
    Columns?: ComponentFramework.PropertyTypes.StringProperty;
}

export interface IPcfDatasetBindingEntryParameters<TData = unknown> {
    /** Made by `createPcfDatasetBindingFrame` at module level. */
    frame: PcfDatasetBindingFrameHost<TData>;
    /** How the frame's body is set up from the PCF's bindings, such as `POWER_APPS_GRID_BODY`. */
    body: IPcfDatasetBindingBody;
    /** Laid over the default, which shows `PcfUnavailable` on a new form. */
    unavailable?: Partial<IPcfReactEntryUnavailableParameters>;
}

/** The entry of a PCF bound to a data-set, showing the host view its `Dataset` holds. */
export class PcfDatasetBindingEntry<IInputs extends IPcfDatasetBindingEntryInputs, TData = unknown> extends PcfReactEntry<IInputs, Record<string, never>, IPcfDatasetBindingFrameProps<TData>> {
    private _body: IPcfDatasetBindingBody;
    private _bridge!: PowerAppsDatasetBridge;
    private _hostQueryKey?: string;
    private _binding!: PcfDatasetBinding<TData>;

    constructor(parameters: IPcfDatasetBindingEntryParameters<TData>) {
        super({ frameProps: { frame: parameters.frame, title: 'Dataset control' }, unavailable: { isUnavailable: isNewForm, ...parameters.unavailable } });
        this._body = parameters.body;
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        super.init(context, notifyOutputChanged, state, container);
        this._bridge = new PowerAppsDatasetBridge({ context });
        this._binding = new PcfDatasetBinding<TData>({
            getBinding: name => (this.context.parameters as unknown as Record<string, ComponentFramework.PropertyTypes.Property | undefined>)[name]?.raw,
            script: getPcfBindingScript(context),
            languageId: context.userSettings.languageId,
            body: this._body,
        });
    }

    public updateView(context: ComponentFramework.Context<IInputs>): void {
        this._bridge.updateView(context);
        //before our own query reaches the host
        this._hostQueryKey ??= this._bridge.getQuery().key;
        super.updateView(context);
    }

    public destroy(): void {
        super.destroy();
        this._bridge.destroy();
    }

    protected getContentProps(context: ComponentFramework.Context<IInputs>) {
        return {
            enablePagination: isPartEnabled(context.parameters.EnablePagination),
            enablePageSizeSwitcher: isPartEnabled(context.parameters.EnablePageSizeSwitcher),
            onLoadConfig: this._loadConfig,
            hostQueryKey: this._hostQueryKey!,
            onProviderCreated: (provider: IDataProvider) => this._bridge.attach(provider),
            getRecordCommands: (recordIds: string[], commandButtonIds: string[]) => this._bridge.getRecordCommands(recordIds, commandButtonIds),
        };
    }

    private _loadConfig = async (datasetControl: IDatasetControl<TData>): Promise<IPcfDatasetBindingFrameConfig<TData>> => {
        const query = this._bridge.getQuery();
        const { view, metadata } = await this._binding.load(datasetControl, { id: query.viewId, name: query.title, columns: query.columns });
        return { view: { ...view, dataSource: query.fetchXml }, metadata };
    };
}
