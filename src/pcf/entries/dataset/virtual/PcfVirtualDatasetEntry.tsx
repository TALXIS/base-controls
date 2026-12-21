import React from 'react';
import type { IDatasetControl } from '@controls/dataset-control';
import { IPcfReactEntryComponents, IPcfReactEntryFrameProps, IPcfReactEntryMock, IPcfReactEntryParameters, isNewForm, PcfReactEntry } from '../../base';
import { getPcfDatasetScript, IPcfDatasetView, parseMetadata, runPcfDatasetScript } from '../shared/PcfDatasetConfig';
import type { IPcfDatasetEntryInputs } from '../shared/PcfDatasetInputs';
import { createTranslations } from '../shared/PcfDatasetTranslations';
import { IPcfVirtualDatasetConfig, IPcfVirtualDatasetContentProps, IPcfVirtualDatasetControlProps, PcfVirtualDatasetControl, PcfVirtualDatasetProviderKind } from './PcfVirtualDatasetControl';

/** The manifest inputs `PcfVirtualDatasetEntry` reads. */
export interface IPcfVirtualDatasetEntryInputs extends IPcfDatasetEntryInputs {
    /** JSON `IPcfDatasetView[]`. */
    Views?: ComponentFramework.PropertyTypes.StringProperty;
    DataProvider: ComponentFramework.PropertyTypes.EnumProperty<PcfVirtualDatasetProviderKind>;
}

interface IPcfVirtualDatasetEntryRenderParameters<TData> {
    /** Draws the parts under `DatasetControl.Root`, such as `PcfVirtualDatasetLayout` around `PcfDatasetGrid`. */
    onRender: IPcfVirtualDatasetControlProps<TData>['onRender'];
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
    onConfigureViews?: (views: IPcfDatasetView<TData>[]) => IPcfDatasetView<TData>[] | Promise<IPcfDatasetView<TData>[]>;
    /** Whether `PcfUnavailable` is shown instead of the control; defaults to `isNewForm`. */
    isUnavailable?: (context: ComponentFramework.Context<unknown>) => boolean;
    components?: IPcfReactEntryComponents;
    /** Such as `createPcfVirtualDatasetMock`. */
    mock?: IPcfReactEntryMock<IPcfVirtualDatasetEntryInputs>;
};

/** The entry of a PCF that brings its own views in a binding, such as VirtualDataset. */
export class PcfVirtualDatasetEntry<IInputs extends IPcfVirtualDatasetEntryInputs, TData = unknown> implements ComponentFramework.StandardControl<IInputs, Record<string, never>> {
    private _entry: PcfReactEntry<IInputs>;
    private _context!: ComponentFramework.Context<IInputs>;
    private _config?: IPcfVirtualDatasetConfig<TData>;
    private _onConfigureViews: IPcfVirtualDatasetEntryParameters<TData>['onConfigureViews'];

    constructor(parameters: IPcfVirtualDatasetEntryParameters<TData>) {
        this._onConfigureViews = parameters.onConfigureViews;
        const { isUnavailable = isNewForm, components, mock } = parameters;
        this._entry = new PcfReactEntry<IInputs>({ ...this._getRenderParameters(parameters), isUnavailable, components, mock });
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        this._context = context;
        this._entry.init(context, notifyOutputChanged, state, container);
    }

    public updateView(context: ComponentFramework.Context<IInputs>): void {
        this._context = context;
        this._entry.updateView(context);
    }

    public getOutputs(): Record<string, never> {
        return this._entry.getOutputs();
    }

    public destroy(): void {
        this._entry.destroy();
    }

    private _getRenderParameters(parameters: IPcfVirtualDatasetEntryParameters<TData>): IPcfReactEntryParameters<IInputs> {
        const getControlProps = (context: ComponentFramework.Context<IInputs>) => ({ providerKind: context.parameters.DataProvider.raw ?? 'Memory', onLoadConfig: this._loadConfig });
        if (parameters.frame) {
            const { component: Frame, ...frameSettings } = parameters.frame;
            return { onRenderFrame: props => <Frame {...props} {...getControlProps(props.context)} frame={{ ...props.frame, ...frameSettings }} /> };
        }
        const { onRender, onSetup } = parameters;
        return { onRender: props => <PcfVirtualDatasetControl {...props} {...getControlProps(props.context)} onSetup={onSetup} onRender={onRender} /> };
    }

    private _loadConfig = async (datasetControl: IDatasetControl<TData>): Promise<IPcfVirtualDatasetConfig<TData>> => {
        //kept untranslated, so a script sees the markers on every mount
        this._config = await runPcfDatasetScript(getPcfDatasetScript(this._context), datasetControl, this._config ?? await this._getBindingConfig());
        const translations = createTranslations(this._context.parameters.Translations?.raw, this._context.userSettings.languageId);
        return {
            views: this._config.views?.map(view => translations.translateView(view)),
            metadata: translations.translateMetadata(this._config.metadata),
        };
    };

    private async _getBindingConfig(): Promise<IPcfVirtualDatasetConfig<TData>> {
        const { Views } = this._context.parameters;
        const views: IPcfDatasetView<TData>[] = Views?.raw ? JSON.parse(Views.raw) : [];
        return { views: await this._onConfigureViews?.(views) ?? views, metadata: parseMetadata(this._context.parameters.EntityMetadata?.raw) };
    }
}
