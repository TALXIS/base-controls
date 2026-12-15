import React from 'react';
import type { IDatasetControl } from '@controls/dataset-control';
import { IPcfReactEntryComponents, IPcfReactEntryFrameProps, IPcfReactEntryMock, IPcfReactEntryParameters, PcfReactEntry } from '../root';
import { createTranslations, getPcfBindingScript, IPcfBindingEntryInputs, IPcfBindingConfig, IPcfBindingView, isNewForm, parseMetadata, runConfigScript } from './PcfBindings';
import { IPcfDatasetControlProps, PcfDatasetControl, PcfDatasetControlProviderKind } from './PcfDatasetControl';

export interface IPcfDatasetControlEntryInputs extends IPcfBindingEntryInputs {
    /** JSON `IPcfBindingView[]`. */
    Views?: ComponentFramework.PropertyTypes.StringProperty;
    DataProvider: ComponentFramework.PropertyTypes.EnumProperty<PcfDatasetControlProviderKind>;
}

interface IPcfDatasetControlEntryRenderParameters<TData> {
    /** Draws the control inside `DatasetControl.Body`, such as `PcfDatasetControlGrid`. */
    onRenderControl: () => JSX.Element | null;
    /** Called with the dataset control of each mount, before it loads. */
    onSetup?: (datasetControl: IDatasetControl<TData>) => void;
    frame?: never;
}

interface IPcfDatasetControlEntryFrameParameters<TData> {
    /** Its `component` comes from `createPcfDatasetControlFrame`, which takes the control. */
    frame: IPcfReactEntryFrameProps<IPcfDatasetControlProps<TData>>;
}

export type IPcfDatasetControlEntryParameters<TData = unknown> = (IPcfDatasetControlEntryRenderParameters<TData> | IPcfDatasetControlEntryFrameParameters<TData>) & {
    /** Returns the views from the ones in the `Views` binding, before a script changes them. */
    onConfigureViews?: (views: IPcfBindingView<TData>[]) => IPcfBindingView<TData>[];
    /** Whether `PcfUnavailable` is shown instead of the control; defaults to `isNewForm`. */
    isUnavailable?: (context: ComponentFramework.Context<unknown>) => boolean;
    components?: IPcfReactEntryComponents;
    /** Such as `createPcfDatasetControlMock`. */
    mock?: IPcfReactEntryMock<IPcfDatasetControlEntryInputs>;
};

const toReactEntryParameters = <TData,>(parameters: IPcfDatasetControlEntryParameters<TData>): IPcfReactEntryParameters<IPcfDatasetControlEntryInputs, IPcfDatasetControlProps<TData>> => {
    const { isUnavailable = isNewForm, components, mock } = parameters;
    if (parameters.frame) {
        return { frame: parameters.frame, isUnavailable, components, mock };
    }
    const { onRenderControl, onSetup } = parameters;
    return { isUnavailable, components, mock, onRender: props => <PcfDatasetControl {...props} onSetup={onSetup} onRenderControl={onRenderControl} /> };
};

/** The entry of a PCF that draws our dataset control, with views from its `Views` binding. */
export class PcfDatasetControlEntry<IInputs extends IPcfDatasetControlEntryInputs, TData = unknown> extends PcfReactEntry<IInputs, Record<string, never>, IPcfDatasetControlProps<TData>> {
    private _config?: IPcfBindingConfig<TData>;
    private _onConfigureViews: IPcfDatasetControlEntryParameters<TData>['onConfigureViews'];

    constructor(parameters: IPcfDatasetControlEntryParameters<TData>) {
        super(toReactEntryParameters(parameters));
        this._onConfigureViews = parameters.onConfigureViews;
    }

    protected getContentProps(context: ComponentFramework.Context<IInputs>) {
        return {
            providerKind: context.parameters.DataProvider.raw ?? 'Memory',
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
        const views: IPcfBindingView<TData>[] = Views?.raw ? JSON.parse(Views.raw) : [];
        return { views: this._onConfigureViews?.(views) ?? views, metadata: parseMetadata(this.context.parameters.EntityMetadata?.raw) };
    }
}
