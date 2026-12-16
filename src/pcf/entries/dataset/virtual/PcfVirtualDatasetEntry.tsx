import React from 'react';
import type { IDatasetControl } from '@controls/dataset-control';
import { IPcfReactEntryComponents, IPcfReactEntryFrameProps, IPcfReactEntryMock, IPcfReactEntryParameters, isNewForm, PcfReactEntry } from '../../base';
import { getPcfDatasetScript, IPcfDatasetView, parseMetadata, runPcfDatasetScript } from '../shared/PcfDatasetConfig';
import type { IPcfDatasetEntryInputs } from '../shared/PcfDatasetInputs';
import { createTranslations } from '../shared/PcfDatasetTranslations';
import { IPcfVirtualDatasetConfig, IPcfVirtualDatasetContentProps, PcfVirtualDatasetControl, PcfVirtualDatasetProviderKind } from './PcfVirtualDatasetControl';

/** The manifest inputs `PcfVirtualDatasetEntry` reads. */
export interface IPcfVirtualDatasetEntryInputs extends IPcfDatasetEntryInputs {
    /** JSON `IPcfDatasetView[]`. */
    Views?: ComponentFramework.PropertyTypes.StringProperty;
    DataProvider: ComponentFramework.PropertyTypes.EnumProperty<PcfVirtualDatasetProviderKind>;
}

interface IPcfVirtualDatasetEntryRenderParameters<TData> {
    /** Draws the control inside `DatasetControl.Body`, such as `PcfDatasetGrid`. */
    onRenderControl: () => JSX.Element | null;
    /** Called with the dataset control of each mount, before it loads. */
    onSetup?: (datasetControl: IDatasetControl<TData>) => void;
    frame?: never;
}

interface IPcfVirtualDatasetEntryFrameParameters<TData> {
    /** Its `component` comes from `createPcfVirtualDatasetFrame`, which takes the control. */
    frame: IPcfReactEntryFrameProps<IPcfVirtualDatasetContentProps<TData>>;
}

export type IPcfVirtualDatasetEntryParameters<TData = unknown> = (IPcfVirtualDatasetEntryRenderParameters<TData> | IPcfVirtualDatasetEntryFrameParameters<TData>) & {
    /** Returns the views from the ones in the `Views` binding, before a script changes them. */
    onConfigureViews?: (views: IPcfDatasetView<TData>[]) => IPcfDatasetView<TData>[];
    /** Whether `PcfUnavailable` is shown instead of the control; defaults to `isNewForm`. */
    isUnavailable?: (context: ComponentFramework.Context<unknown>) => boolean;
    components?: IPcfReactEntryComponents;
    /** Such as `createPcfVirtualDatasetMock`. */
    mock?: IPcfReactEntryMock<IPcfVirtualDatasetEntryInputs>;
};

const toReactEntryParameters = <TData,>(parameters: IPcfVirtualDatasetEntryParameters<TData>): IPcfReactEntryParameters<IPcfVirtualDatasetEntryInputs, IPcfVirtualDatasetContentProps<TData>> => {
    const { isUnavailable = isNewForm, components, mock } = parameters;
    if (parameters.frame) {
        return { frame: parameters.frame, isUnavailable, components, mock };
    }
    const { onRenderControl, onSetup } = parameters;
    return { isUnavailable, components, mock, onRender: props => <PcfVirtualDatasetControl {...props} onSetup={onSetup} onRenderControl={onRenderControl} /> };
};

/** The entry of a PCF that brings its own views in a binding, such as VirtualDataset. */
export class PcfVirtualDatasetEntry<IInputs extends IPcfVirtualDatasetEntryInputs, TData = unknown> extends PcfReactEntry<IInputs, Record<string, never>, IPcfVirtualDatasetContentProps<TData>> {
    private _config?: IPcfVirtualDatasetConfig<TData>;
    private _onConfigureViews: IPcfVirtualDatasetEntryParameters<TData>['onConfigureViews'];

    constructor(parameters: IPcfVirtualDatasetEntryParameters<TData>) {
        super(toReactEntryParameters(parameters));
        this._onConfigureViews = parameters.onConfigureViews;
    }

    protected getContentProps(context: ComponentFramework.Context<IInputs>) {
        return {
            providerKind: context.parameters.DataProvider.raw ?? 'Memory',
            onLoadConfig: this._loadConfig,
        };
    }

    private _loadConfig = async (datasetControl: IDatasetControl<TData>): Promise<IPcfVirtualDatasetConfig<TData>> => {
        //kept untranslated, so a script sees the markers on every mount
        this._config = await runPcfDatasetScript(getPcfDatasetScript(this.context), datasetControl, this._config ?? this._getBindingConfig());
        const translations = createTranslations(this.context.parameters.Translations?.raw, this.context.userSettings.languageId);
        return {
            views: this._config.views?.map(view => translations.translateView(view)),
            metadata: translations.translateMetadata(this._config.metadata),
        };
    };

    private _getBindingConfig(): IPcfVirtualDatasetConfig<TData> {
        const { Views } = this.context.parameters;
        const views: IPcfDatasetView<TData>[] = Views?.raw ? JSON.parse(Views.raw) : [];
        return { views: this._onConfigureViews?.(views) ?? views, metadata: parseMetadata(this.context.parameters.EntityMetadata?.raw) };
    }
}
