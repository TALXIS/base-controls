import type { DeepPartial, IColumn, IDataProvider, IRawRecord } from '@talxis/client-libraries';
import type { IDatasetControl, IDatasetControlViewControl, IDatasetControlViewGroup, IDatasetControlViewParameters } from '@controls/dataset-control';
import type { IDatasetControlViewColumn, IDatasetControlViewGrouping } from '@controls/dataset-control/runtime/interfaces';
import type { IPcfReactEntryInputs } from '../root';
import { PcfDatasetControlTranslations, renderOverride } from './PcfDatasetControlTranslations';

type StringProperty = ComponentFramework.PropertyTypes.StringProperty;
type TwoOptionsProperty = ComponentFramework.PropertyTypes.TwoOptionsProperty;

/** The inputs both binding entries read. */
export interface IPcfBindingEntryInputs extends IPcfReactEntryInputs {
    /** JSON entity metadata, set on the provider. */
    EntityMetadata?: StringProperty;
    /** JSON `PcfDatasetControlTranslationDictionary`, which `{{t 'key'}}` in the bindings is looked up in. */
    Translations?: StringProperty;
    ClientApiWebresourceName?: StringProperty;
    /** Called with `IPcfBindingScriptParameters` on every mount, before the data loads. */
    ClientApiFunctionName?: StringProperty;
}

export interface IPcfBindingView<TData = unknown> {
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
    /** Which parts the dataset control draws while this view is open. */
    parameters?: IDatasetControlViewParameters;
}

export interface IPcfBindingConfig<TData = unknown> {
    views?: IPcfBindingView<TData>[];
    metadata?: DeepPartial<Xrm.Metadata.EntityMetadata>;
}

/** What the client API function is called with. */
export interface IPcfBindingScriptParameters<TConfig = IPcfBindingConfig, TData = unknown> {
    /** The runtime being mounted; it has no provider or view until it is ready. */
    datasetControl: IDatasetControl<TData>;
    controlId?: string;
    /** The bindings on the first mount, the config last set on later ones. */
    config: TConfig;
    /** The control waits until this is called, on every mount. */
    setConfig: (config: TConfig) => void;
}

/** The `EntityMetadata` binding's JSON. */
export const parseMetadata = (value: string | null | undefined): IPcfBindingConfig['metadata'] => value ? JSON.parse(value) : undefined;

/** How a host runs the client API function a binding names. */
export interface IPcfBindingScript {
    /** None runs without it. */
    functionName?: string | null;
    webResourceName?: string | null;
    controlId?: string;
    /** Loads the web resource and calls the function, as `Xrm.Utility.executeFunction` does. */
    executeFunction: (webResourceName: string, functionName: string, parameters: unknown[]) => Promise<unknown>;
}

/** The client API function a PCF's `ClientApi…` bindings name, run through `Xrm.Utility.executeFunction`. */
export const getPcfBindingScript = (context: ComponentFramework.Context<IPcfBindingEntryInputs, any>): IPcfBindingScript => ({
    functionName: context.parameters.ClientApiFunctionName?.raw,
    webResourceName: context.parameters.ClientApiWebresourceName?.raw,
    //@ts-ignore - typings
    controlId: context.utils._customControlProperties?.controlId,
    //@ts-ignore - typings
    executeFunction: async (webResourceName, functionName, parameters) => await Xrm.Utility.executeFunction(webResourceName, functionName, parameters),
});

/** Hands the config to the client API function and waits for the one it sets, when the binding names a function. */
export const runConfigScript = async <TConfig, TData>(script: IPcfBindingScript, datasetControl: IDatasetControl<TData>, config: TConfig): Promise<TConfig> => {
    if (!script.functionName) {
        return config;
    }
    if (!script.webResourceName) {
        throw new Error('The "ClientApiWebresourceName" parameter is required when "ClientApiFunctionName" is set.');
    }
    let onConfigSet!: (config: TConfig) => void;
    const configSet = new Promise<TConfig>(resolve => onConfigSet = resolve);
    const parameters: IPcfBindingScriptParameters<TConfig, TData> = {
        datasetControl,
        controlId: script.controlId,
        config,
        setConfig: newConfig => onConfigSet(newConfig),
    };
    await script.executeFunction(script.webResourceName, script.functionName, [parameters]);
    return await configSet;
};

/** The `Translations` binding's dictionary, in the user's language. */
export const createTranslations = (value: string | null | undefined, languageId: number): PcfDatasetControlTranslations => new PcfDatasetControlTranslations({
    dictionary: value ? JSON.parse(value) : {},
    languageId,
});

export const isPartEnabled = (property?: TwoOptionsProperty): boolean => property?.raw ?? true;

/** Where both bindings keep the dataset control's state. */
export const DATASET_CONTROL_STATE_KEY = 'datasetControl';

/** Lays each definition over the provider's column of the same name and adds the addable ones it lacks. */
export const addColumnDefinitions = (provider: IDataProvider, definitions: IDatasetControlViewColumn[], addable: IDatasetControlViewColumn[] = []): void => {
    const definitionsByName = new Map(definitions.map(column => [column.name, toColumnDefinition(column)]));
    const addableDefinitions = addable.map(toColumnDefinition);
    provider.hooks.availableColumns.add((columns, options) => {
        if (options?.entityName) {
            return;
        }
        columns.forEach((column, index) => {
            const definition = definitionsByName.get(column.name);
            if (definition) {
                const rendered = renderOverride(definition, column);
                columns[index] = { ...column, ...rendered, metadata: { ...column.metadata, ...rendered.metadata } as IColumn['metadata'] };
            }
        });
        for (const column of addableDefinitions) {
            if (!columns.some(existing => existing.name === column.name)) {
                columns.push(renderOverride(column, undefined));
            }
        }
    });
};

//set once Dataverse's has loaded, so the binding can read Dataverse's values
export const applyMetadata = (provider: IDataProvider, metadata: IPcfBindingConfig['metadata']): void => {
    if (metadata) {
        const loaded = provider.getMetadata();
        provider.setMetadata({ ...loaded, ...renderOverride(metadata, loaded) });
    }
};

//the provider loads the fetchXml's own attributes hidden
export const showColumn = (column: IDatasetControlViewColumn, loaded: IDatasetControlViewColumn | undefined): IDatasetControlViewColumn =>
    ({ ...loaded, isHidden: false, ...renderOverride(column, loaded) });

//where and how a view shows the column is the view's own
const toColumnDefinition = ({ isHidden, order, grouping, aggregation, ...definition }: IDatasetControlViewColumn): IColumn => definition as IColumn;

/** Whether the PCF sits on a record form whose record is not saved yet. */
export const isNewForm = (context: ComponentFramework.Context<unknown>): boolean => {
    //a home page names its table too, so only a record form counts
    return Xrm.Utility.getPageContext().input.pageType === 'entityrecord' && !getFormRecordId(context);
};

/** Whether the PCF is a table's home page. */
export const isHomePage = (context: ComponentFramework.Context<unknown>): boolean => {
    //a record in a dialog over a home page may report the page behind it
    return Xrm.Utility.getPageContext().input.pageType === 'entitylist' && !getFormRecordId(context);
};

const getFormRecordId = (context: ComponentFramework.Context<unknown>): string | undefined =>
    (context.mode as ComponentFramework.Mode & { contextInfo?: { entityId?: string } }).contextInfo?.entityId;
