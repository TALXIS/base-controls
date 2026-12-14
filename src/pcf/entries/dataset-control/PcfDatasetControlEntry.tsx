import React from 'react';
import type { IDatasetControl } from '@controls/dataset-control';
import { IPcfReactEntryErrorParameters, IPcfReactEntryFrameProps, IPcfReactEntryMock, IPcfReactEntryParameters, IPcfReactEntryUnavailableParameters, PcfReactEntry } from '../root';
import { createTranslations, getPcfBindingScript, IPcfBindingEntryInputs, IPcfBindingConfig, isNewForm, isPartEnabled, parseMetadata, runConfigScript } from './PcfBindings';
import { IPcfDatasetControlParts, IPcfDatasetControlProps, PcfDatasetControl, PcfDatasetControlProviderKind } from './PcfDatasetControl';

type TwoOptionsProperty = ComponentFramework.PropertyTypes.TwoOptionsProperty;

export interface IPcfDatasetControlEntryInputs extends IPcfBindingEntryInputs {
    /** JSON `IPcfBindingView[]`. */
    Views?: ComponentFramework.PropertyTypes.StringProperty;
    DataProvider: ComponentFramework.PropertyTypes.EnumProperty<PcfDatasetControlProviderKind>;
    EnableViewSwitcher?: TwoOptionsProperty;
    EnableQuickFind?: TwoOptionsProperty;
    EnableCommandBar?: TwoOptionsProperty;
    EnableEditColumns?: TwoOptionsProperty;
}

interface IPcfDatasetControlEntryRenderParameters {
    /** Draws the control inside `DatasetControl.Body`, such as `PcfDatasetControlGrid`. */
    onRenderControl: () => JSX.Element | null;
}

interface IPcfDatasetControlEntryFrameParameters<TData> {
    /** The frame comes from `createPcfDatasetControlFrame`, which takes the control. */
    frameProps: IPcfReactEntryFrameProps<IPcfDatasetControlProps<TData>>;
}

export type IPcfDatasetControlEntryParameters<TData = unknown> = (IPcfDatasetControlEntryRenderParameters | IPcfDatasetControlEntryFrameParameters<TData>) & {
    /** Laid over the default, which shows `PcfUnavailable` on a new form. */
    unavailable?: Partial<IPcfReactEntryUnavailableParameters>;
    error?: IPcfReactEntryErrorParameters;
    /** Such as `createPcfDatasetControlMock`. */
    mock?: IPcfReactEntryMock<IPcfDatasetControlEntryInputs>;
};

const toReactEntryParameters = <TData,>(parameters: IPcfDatasetControlEntryParameters<TData>): IPcfReactEntryParameters<IPcfDatasetControlEntryInputs, IPcfDatasetControlProps<TData>> => {
    const unavailable = { isUnavailable: isNewForm, ...parameters.unavailable };
    if ('frameProps' in parameters) {
        return { ...parameters, unavailable };
    }
    const { onRenderControl } = parameters;
    return { ...parameters, unavailable, onRender: props => <PcfDatasetControl {...props} onRenderControl={onRenderControl} /> };
};

/** The entry of a PCF that draws our dataset control, with views from its `Views` binding. */
export class PcfDatasetControlEntry<IInputs extends IPcfDatasetControlEntryInputs, TData = unknown> extends PcfReactEntry<IInputs, Record<string, never>, IPcfDatasetControlProps<TData>> {
    private _config?: IPcfBindingConfig<TData>;

    constructor(parameters: IPcfDatasetControlEntryParameters<TData>) {
        super(toReactEntryParameters(parameters));
    }

    protected getContentProps(context: ComponentFramework.Context<IInputs>) {
        return {
            providerKind: context.parameters.DataProvider.raw ?? 'Memory',
            parts: this._getParts(context),
            onLoadConfig: this._loadConfig,
        };
    }

    private _loadConfig = async (datasetControl: IDatasetControl<TData>): Promise<IPcfBindingConfig<TData>> => {
        //kept untranslated, so a script sees the markers on every mount
        this._config = await runConfigScript(getPcfBindingScript(this.context), datasetControl, this._config ?? this._getBindingConfig());
        const translations = createTranslations(this.context.parameters.Translations?.raw, this.context.userSettings.languageId);
        return {
            views: this._config.views?.map(view => translations.translateView(view)),
            metadata: translations.translateMetadata(this._config.metadata),
        };
    };

    private _getBindingConfig(): IPcfBindingConfig<TData> {
        const { Views } = this.context.parameters;
        return { views: Views?.raw ? JSON.parse(Views.raw) : [], metadata: parseMetadata(this.context.parameters.EntityMetadata?.raw) };
    }

    private _getParts(context: ComponentFramework.Context<IInputs>): IPcfDatasetControlParts {
        const { parameters } = context;
        return {
            enableViewSwitcher: isPartEnabled(parameters.EnableViewSwitcher),
            enableQuickFind: isPartEnabled(parameters.EnableQuickFind),
            enableCommandBar: isPartEnabled(parameters.EnableCommandBar),
            enableEditColumns: isPartEnabled(parameters.EnableEditColumns),
            enablePagination: isPartEnabled(parameters.EnablePagination),
            enablePageSizeSwitcher: isPartEnabled(parameters.EnablePageSizeSwitcher),
        };
    }
}
