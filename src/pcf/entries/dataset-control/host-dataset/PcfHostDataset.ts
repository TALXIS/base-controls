import type { IDataProvider } from '@talxis/client-libraries';
import type { IDatasetControl, IDatasetControlViewControl, IDatasetControlViewDefinition } from '@controls/dataset-control';
import type { IDatasetControlViewColumn, IDatasetControlViewGrouping } from '@controls/dataset-control/runtime/interfaces';
import {
    addColumnDefinitions, applyMetadata, createTranslations, IPcfBindingConfig, IPcfBindingScript, IPcfBindingView, parseMetadata, runConfigScript, showColumn,
} from '../PcfDatasetControlEntry';

/** A binding's value as the host holds it: `'true'` and `'false'` or the value itself. */
export type PcfDatasetBindingValue = string | number | boolean | null | undefined;

/** Reads a binding of the PCF by name. */
export type PcfDatasetBindingGetter = (name: string) => PcfDatasetBindingValue;

/** How the part drawing the records is set up from the PCF's bindings. */
export interface IPcfDatasetBindingBody {
    /** Its setup in the view's `control`, which a script may change. */
    getControl: (getBinding: PcfDatasetBindingGetter) => IDatasetControlViewControl;
    /** The setup it is drawn with, after a script set it. */
    getFinalControl?: (control: IDatasetControlViewControl) => IDatasetControlViewControl;
}

export interface IPcfDatasetBindingParameters {
    getBinding: PcfDatasetBindingGetter;
    script: IPcfBindingScript;
    /** Which language `{{t 'key'}}` markers are read in. */
    languageId: number;
    body: IPcfDatasetBindingBody;
}

/** A view as the host shows it. */
export interface IPcfDatasetBindingHostView {
    id: string;
    name: string;
    /** In the host's order. */
    columns: IDatasetControlViewColumn[];
}

/** The host's view, with the bindings' columns and the body's setup. */
export interface IPcfDatasetBindingView<TData = unknown> extends Pick<IPcfBindingView<TData>, 'columns' | 'grouping' | 'control' | 'data'> {
    /** The host's; a script cannot change it. */
    id: string;
    /** The host's; a script cannot change it. */
    name: string;
}

/** What a client API script reads and sets. */
export interface IPcfDatasetBindingConfig<TData = unknown> {
    view: IPcfDatasetBindingView<TData>;
    metadata?: IPcfBindingConfig['metadata'];
}

/** What a dataset-bound PCF's bindings mean, the same in every host: the view they set up, its script and its texts. */
export class PcfDatasetBinding<TData = unknown> {
    private _parameters: IPcfDatasetBindingParameters;
    private _configs = new Map<string, IPcfDatasetBindingConfig<TData>>();

    constructor(parameters: IPcfDatasetBindingParameters) {
        this._parameters = parameters;
    }

    /** The view the bindings set up over the host's, before a script changes it. */
    public getConfig(hostView: IPcfDatasetBindingHostView): IPcfDatasetBindingConfig<TData> {
        const { getBinding, body } = this._parameters;
        const control = body.getControl(getBinding);
        return { view: { id: hostView.id, name: hostView.name, columns: this._getColumns(hostView), grouping: toGrouping(getBinding('GroupingType')), control }, metadata: parseMetadata(getBinding('EntityMetadata') as string) };
    }

    /** The view the control opens: the script's last config for it, or the bindings', translated. */
    public async load(datasetControl: IDatasetControl<TData>, hostView: IPcfDatasetBindingHostView): Promise<IPcfDatasetBindingConfig<TData>> {
        const { script, getBinding, languageId, body } = this._parameters;
        //kept untranslated, so a script sees the markers on every mount
        const config = await runConfigScript(script, datasetControl, this._configs.get(hostView.id) ?? this.getConfig(hostView));
        this._configs.set(hostView.id, config);
        const translations = createTranslations(getBinding('Translations') as string, languageId);
        const control = config.view.control && (body.getFinalControl?.(config.view.control) ?? config.view.control);
        return {
            view: translations.translateView({ ...config.view, id: hostView.id, name: hostView.name, control }),
            metadata: translations.translateMetadata(config.metadata),
        };
    }

    //the Columns binding redefines the host's columns by name
    private _getColumns(hostView: IPcfDatasetBindingHostView): IDatasetControlViewColumn[] {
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
export const resolvePcfDatasetBindingView = async <TData,>(provider: IDataProvider, config: IPcfDatasetBindingConfig<TData>, dataSource?: string): Promise<IDatasetControlViewDefinition<TData>> => {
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
    return { columns: [...shownColumns, ...hiddenColumns], grouping: config.view.grouping, data: config.view.data, control: config.view.control };
};

const toGrouping = (value: PcfDatasetBindingValue): IDatasetControlViewGrouping | undefined => value === 'nested' || value === 'flat' ? { type: value } : undefined;
