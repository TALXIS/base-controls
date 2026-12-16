import type { DeepPartial, IRawRecord } from '@talxis/client-libraries';
import type { IDatasetControl, IDatasetControlViewControl, IDatasetControlViewGroup, IDatasetControlViewParameters } from '@controls/dataset-control';
import type { IDatasetControlViewColumn, IDatasetControlViewGrouping } from '@controls/dataset-control/runtime/interfaces';
import type { IPcfDatasetEntryInputs } from './PcfDatasetInputs';

/** The entity metadata a PCF lays over the provider's. */
export type PcfDatasetMetadata = DeepPartial<Xrm.Metadata.EntityMetadata>;

/** A view of a dataset PCF, as its bindings and script describe it. */
export interface IPcfDatasetView<TData = unknown> {
    id: string;
    name: string;
    group?: IDatasetControlViewGroup;
    /** A fetchXml for the FetchXml provider, records for the Memory provider. */
    dataSource: string | IRawRecord[];
    /** Laid by name over the layout's or the fetchXml's columns; the rest are appended. */
    columns?: IDatasetControlViewColumn[];
    grouping?: IDatasetControlViewGrouping;
    /** What the PCF's body reads through `getView().data`. */
    data?: TData;
    /** What the PCF's body reads through `getView().control`. */
    control?: IDatasetControlViewControl;
    /** Which parts are drawn; the PCF's own defaults fill in what is unset. */
    parameters?: IDatasetControlViewParameters;
}

/** The `EntityMetadata` binding's JSON. */
export const parseMetadata = (value: string | null | undefined): PcfDatasetMetadata | undefined => value ? JSON.parse(value) : undefined;

/** What the client API function is called with. */
export interface IPcfDatasetScriptParameters<TConfig, TData = unknown> {
    /** The runtime being mounted; it has no provider or view until it is ready. */
    datasetControl: IDatasetControl<TData>;
    controlId?: string;
    /** The bindings on the first mount, the config last set on later ones. */
    config: TConfig;
    /** The control waits until this is called, on every mount. */
    setConfig: (config: TConfig) => void;
}

/** How a host runs the client API function a binding names. */
export interface IPcfDatasetScript {
    /** None runs without it. */
    functionName?: string | null;
    webResourceName?: string | null;
    controlId?: string;
    /** Loads the web resource and calls the function, as `Xrm.Utility.executeFunction` does. */
    executeFunction: (webResourceName: string, functionName: string, parameters: unknown[]) => Promise<unknown>;
}

/** The client API function a PCF's `ClientApi…` bindings name. */
export const getPcfDatasetScript = (context: ComponentFramework.Context<IPcfDatasetEntryInputs, any>): IPcfDatasetScript => ({
    functionName: context.parameters.ClientApiFunctionName?.raw,
    webResourceName: context.parameters.ClientApiWebresourceName?.raw,
    //@ts-ignore - typings
    controlId: context.utils._customControlProperties?.controlId,
    //@ts-ignore - typings
    executeFunction: async (webResourceName, functionName, parameters) => await Xrm.Utility.executeFunction(webResourceName, functionName, parameters),
});

/** Runs the client API function, if there is one, and returns the config it sets. */
export const runPcfDatasetScript = async <TConfig, TData>(script: IPcfDatasetScript, datasetControl: IDatasetControl<TData>, config: TConfig): Promise<TConfig> => {
    if (!script.functionName) {
        return config;
    }
    if (!script.webResourceName) {
        throw new Error('The "ClientApiWebresourceName" parameter is required when "ClientApiFunctionName" is set.');
    }
    let onConfigSet!: (config: TConfig) => void;
    const configSet = new Promise<TConfig>(resolve => onConfigSet = resolve);
    const parameters: IPcfDatasetScriptParameters<TConfig, TData> = {
        datasetControl,
        controlId: script.controlId,
        config,
        setConfig: newConfig => onConfigSet(newConfig),
    };
    await script.executeFunction(script.webResourceName, script.functionName, [parameters]);
    return await configSet;
};

/** What both dataset PCFs take for the dataset control in their frame. */
export interface IPcfDatasetFrameParameters<TData = unknown> {
    /** Called in the frame with each dataset control before it loads; add renderers here. */
    onSetup?: (datasetControl: IDatasetControl<TData>) => void;
}

/** Where both dataset PCFs keep the dataset control's state. */
export const DATASET_CONTROL_STATE_KEY = 'datasetControl';
