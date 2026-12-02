import ReactDOM from 'react-dom';
import type { IDatasetControl } from '@controls/dataset-control';
import { getPcfBindingScript, IPcfBindingEntryInputs, isPartEnabled, prepareContainer, renderFrame } from '../PcfDatasetControlEntry';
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
}

/** The entry of a PCF bound to a data-set, showing the host view its `Dataset` holds. */
export class PcfDatasetBindingEntry<IInputs extends IPcfDatasetBindingEntryInputs, TData = unknown> {
    private _parameters: IPcfDatasetBindingEntryParameters<TData>;
    private _context!: ComponentFramework.Context<IInputs>;
    private _container!: HTMLDivElement;
    private _bridge!: PowerAppsDatasetBridge;
    private _state: ComponentFramework.Dictionary = {};
    private _hostQueryKey?: string;
    private _binding!: PcfDatasetBinding<TData>;

    constructor(parameters: IPcfDatasetBindingEntryParameters<TData>) {
        this._parameters = parameters;
    }

    /** @param state The PCF's `init` state; the control keeps its state in it for the session. */
    public init(context: ComponentFramework.Context<IInputs>, container: HTMLDivElement, state?: ComponentFramework.Dictionary): void {
        this._context = context;
        this._container = container;
        this._state = state ?? {};
        this._bridge = new PowerAppsDatasetBridge({ context });
        this._binding = new PcfDatasetBinding<TData>({
            getBinding: name => (this._context.parameters as unknown as Record<string, ComponentFramework.PropertyTypes.Property | undefined>)[name]?.raw,
            script: getPcfBindingScript(context),
            languageId: context.userSettings.languageId,
            body: this._parameters.body,
        });
        prepareContainer(container);
    }

    public updateView(context: ComponentFramework.Context<IInputs>): void {
        this._context = context;
        this._bridge.updateView(context);
        //before our own query reaches the host
        this._hostQueryKey ??= this._bridge.getQuery().key;
        renderFrame<IPcfDatasetBindingFrameProps<TData>>(this._container, this._parameters.frame, context, {
            enablePagination: isPartEnabled(context.parameters.EnablePagination),
            enablePageSizeSwitcher: isPartEnabled(context.parameters.EnablePageSizeSwitcher),
            onLoadConfig: this._loadConfig,
            state: this._state,
            hostQueryKey: this._hostQueryKey,
            isUnsavedRecord: this._isUnsavedRecord(),
            onProviderCreated: provider => this._bridge.attach(provider),
            getRecordCommands: (recordIds, commandButtonIds) => this._bridge.getRecordCommands(recordIds, commandButtonIds),
        });
    }

    public destroy(): void {
        ReactDOM.unmountComponentAtNode(this._container);
        this._bridge.destroy();
        //Power Apps hands it back to init when the control is shown again in this session
        this._context.mode.setControlState(this._state);
    }

    private _loadConfig = async (datasetControl: IDatasetControl<TData>): Promise<IPcfDatasetBindingFrameConfig<TData>> => {
        const query = this._bridge.getQuery();
        const { view, metadata } = await this._binding.load(datasetControl, { id: query.viewId, name: query.title, columns: query.columns });
        return { view: { ...view, dataSource: query.fetchXml }, metadata };
    };

    //a home page names its table too, so only a record form counts
    private _isUnsavedRecord(): boolean {
        const contextInfo = (this._context.mode as ComponentFramework.Mode & { contextInfo?: { entityId?: string } }).contextInfo;
        return Xrm.Utility.getPageContext().input.pageType === 'entityrecord' && !contextInfo?.entityId;
    }
}
