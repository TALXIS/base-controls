import type { IDataProvider } from '@talxis/client-libraries';
import type { IDatasetControl, IDatasetControlViewControl, IDatasetControlViewDefinition, IDatasetControlViewParameters } from '@controls/dataset-control';
import type { IDatasetControlViewColumn, IDatasetControlViewGrouping } from '@controls/dataset-control/runtime/interfaces';
import { addColumnDefinitions, applyMetadata, showColumn } from '../shared/PcfDatasetColumns';
import { IPcfDatasetScript, IPcfDatasetView, parseMetadata, PcfDatasetMetadata, runPcfDatasetScript } from '../shared/PcfDatasetConfig';
import { createTranslations } from '../shared/PcfDatasetTranslations';

/** A binding's value as the host holds it: `'true'` and `'false'` or the value itself. */
export type PcfBoundDatasetBindingValue = string | number | boolean | null | undefined;

/** Reads a binding of the PCF by name. */
export type PcfBoundDatasetBindingGetter = (name: string) => PcfBoundDatasetBindingValue;

export interface IPcfBoundDatasetBindingsParameters {
    getBinding: PcfBoundDatasetBindingGetter;
    /** The client API script of the view being loaded. */
    getScript: () => IPcfDatasetScript;
    /** Which language `{{t 'key'}}` markers are read in. */
    languageId: number;
    /** The control's setup in the view before a script changes it. */
    getControl: () => IDatasetControlViewControl | Promise<IDatasetControlViewControl>;
}

/** A view as the host shows it. */
export interface IPcfBoundDatasetHostView {
    id: string;
    name: string;
    /** In the host's order. */
    columns: IDatasetControlViewColumn[];
    /** The host's starting values, which a script may change. */
    parameters?: IDatasetControlViewParameters;
}

/** The host's view, with the bindings' columns and the body's setup. */
export interface IPcfBoundDatasetView<TData = unknown> extends Pick<IPcfDatasetView<TData>, 'columns' | 'grouping' | 'control' | 'data' | 'parameters'> {
    /** The host's; a script cannot change it. */
    id: string;
    /** The host's; a script cannot change it. */
    name: string;
}

/** What the client API script of a bound dataset PCF reads and sets. */
export interface IPcfBoundDatasetConfig<TData = unknown> {
    view: IPcfBoundDatasetView<TData>;
    metadata?: PcfDatasetMetadata;
}

/** Turns a bound PCF's bindings and script into the view it opens, the same in every host. */
export class PcfBoundDatasetBindings<TData = unknown> {
    private _parameters: IPcfBoundDatasetBindingsParameters;
    private _configs = new Map<string, IPcfBoundDatasetConfig<TData>>();

    constructor(parameters: IPcfBoundDatasetBindingsParameters) {
        this._parameters = parameters;
    }

    /** The view the bindings set up over the host's, before a script changes it. */
    public async getConfig(hostView: IPcfBoundDatasetHostView): Promise<IPcfBoundDatasetConfig<TData>> {
        const { getBinding, getControl } = this._parameters;
        const control = await getControl();
        return { view: { id: hostView.id, name: hostView.name, columns: this._getColumns(hostView), grouping: toGrouping(getBinding('GroupingType')), control, parameters: hostView.parameters }, metadata: parseMetadata(getBinding('EntityMetadata') as string) };
    }

    /** The translated view to open, from the bindings or the script's last config. */
    public async load(datasetControl: IDatasetControl<TData>, hostView: IPcfBoundDatasetHostView): Promise<IPcfBoundDatasetConfig<TData>> {
        const { getScript, getBinding, languageId } = this._parameters;
        //kept untranslated, so a script sees the markers on every mount
        const config = await runPcfDatasetScript(getScript(), datasetControl, this._configs.get(hostView.id) ?? await this.getConfig(hostView));
        this._configs.set(hostView.id, config);
        const translations = createTranslations(getBinding('Translations') as string, languageId);
        return {
            view: translations.translateView({ ...config.view, id: hostView.id, name: hostView.name }),
            metadata: translations.translateMetadata(config.metadata),
        };
    }

    //the Columns binding redefines the host's columns by name
    private _getColumns(hostView: IPcfBoundDatasetHostView): IDatasetControlViewColumn[] {
        const value = this._parameters.getBinding('Columns');
        const settings: IDatasetControlViewColumn[] = value ? JSON.parse(String(value)) : [];
        const settingsByName = new Map(settings.map(column => [column.name, column]));
        const hostColumnNames = new Set(hostView.columns.map(column => column.name));
        return [
            ...hostView.columns.map(column => ({ ...column, ...settingsByName.get(column.name) })),
            ...settings.filter(column => !hostColumnNames.has(column.name)),
        ];
    }
}

/**
 * Sets the provider up for a view the binding loaded and returns what the control shows of it.
 *
 * @param dataSource Left out when the host has set the provider's already.
 */
export const resolvePcfBoundDatasetView = async <TData,>(provider: IDataProvider, config: IPcfBoundDatasetConfig<TData>, dataSource?: string): Promise<IDatasetControlViewDefinition<TData>> => {
    const columns = config.view.columns ?? [];
    //Dataverse knows the rest
    addColumnDefinitions(provider, columns, columns.filter(column => column.isVirtual));
    if (dataSource !== undefined) {
        provider.setDataSource(dataSource);
    }
    await provider.preload();
    applyMetadata(provider, config.metadata);
    const loadedColumns = new Map(provider.getColumns().map(column => [column.name, column]));
    const shownColumns = columns.map(column => showColumn(column, loadedColumns.get(column.name)));
    const shownNames = new Set(shownColumns.map(column => column.name));
    //the provider loads the fetchXml's own attributes hidden
    const hiddenColumns = [...loadedColumns.values()].filter(column => !shownNames.has(column.name));
    return { columns: [...shownColumns, ...hiddenColumns], grouping: config.view.grouping, data: config.view.data, control: config.view.control, parameters: config.view.parameters };
};

const toGrouping = (value: PcfBoundDatasetBindingValue): IDatasetControlViewGrouping | undefined => value === 'nested' || value === 'flat' ? { type: value } : undefined;
