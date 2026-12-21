import React from 'react';
import type { IDatasetControl, IDatasetControlViewControl } from '@controls/dataset-control';
import { getPcfHeight, IPcfReactEntryComponents, IPcfReactEntryFrameProps, IPcfReactEntryMock, IPcfReactEntryParameters, PcfReactEntry } from '../../base';
import { getPcfDatasetScript } from '../shared/PcfDatasetConfig';
import { IPcfDatasetEntryInputs, PcfFlagProperty } from '../shared/PcfDatasetInputs';
import { IPcfBoundDatasetConfig, IPcfBoundDatasetHostView, PcfBoundDatasetBindings } from './PcfBoundDatasetBindings';
import { IPcfBoundDatasetContentProps, IPcfBoundDatasetControlProps, PcfBoundDatasetControl } from './PcfBoundDatasetControl';
import { getPcfBoundDatasetHost } from './PcfBoundDatasetHost';
import type { PcfBoundDatasetPlatform } from './PcfBoundDatasetPlatform';
import { PortalDatasetPlatform } from './portal/PortalDatasetPlatform';
import type { IPowerAppsDatasetInputs } from './power-apps/PowerAppsDatasetBridge';
import { PowerAppsDatasetPlatform } from './power-apps/PowerAppsDatasetPlatform';

/** The manifest inputs `PcfBoundDatasetEntry` reads. */
export interface IPcfBoundDatasetEntryInputs extends IPcfDatasetEntryInputs, IPowerAppsDatasetInputs {
    /** The view's starting `parameters.enableEditColumns`, meant for subgrids. */
    EnableEditColumns?: PcfFlagProperty;
    /** The view's starting `parameters.enablePagination`. */
    EnablePagination?: PcfFlagProperty;
    /** The view's starting `parameters.enablePageSizeSwitcher`. */
    EnablePageSizeSwitcher?: PcfFlagProperty;
    /** The view's starting `parameters.enableRecordCount`. */
    EnableRecordCount?: PcfFlagProperty;
    /** JSON column definitions, laid over the host's columns by name. */
    Columns?: ComponentFramework.PropertyTypes.StringProperty;
}

interface IPcfBoundDatasetEntryFrameParameters<TData> {
    /** Its `component` comes from `createPcfBoundDatasetFrame`, which takes the control. */
    frame: IPcfReactEntryFrameProps<IPcfBoundDatasetContentProps<TData>>;
}

interface IPcfBoundDatasetEntryRenderParameters<TData> extends Pick<IPcfBoundDatasetControlProps<TData>, 'onRender' | 'onSetup'> {
    frame?: never;
}

export type IPcfBoundDatasetEntryParameters<IInputs = unknown, TData = unknown> = (IPcfBoundDatasetEntryFrameParameters<TData> | IPcfBoundDatasetEntryRenderParameters<TData>) & {
    /** Returns the view's `control`, before a script changes it. */
    onConfigureControl: (context: ComponentFramework.Context<IInputs>) => IDatasetControlViewControl | Promise<IDatasetControlViewControl>;
    /** Defaults to the platform's: a new form in Power Apps, never in the Portal. */
    isUnavailable?: (context: ComponentFramework.Context<IInputs>) => boolean;
    components?: IPcfReactEntryComponents;
    mock?: IPcfReactEntryMock<IInputs>;
};

/** What a host with its own dataset control, such as the Portal, calls on a bound PCF. */
export interface IPcfBoundDatasetEntry<IInputs = any> extends ComponentFramework.StandardControl<IInputs, Record<string, never>> {
    /** Runs the client API script on the view the host is opening, before `init`. */
    loadView(context: ComponentFramework.Context<IInputs>, hostView: IPcfBoundDatasetHostView): Promise<IPcfBoundDatasetConfig>;
}

/** Whether a PCF is a bound dataset entry, from any bundle's copy of the library. */
export const isPcfBoundDatasetEntry = (pcf: ComponentFramework.StandardControl<any, any>): pcf is IPcfBoundDatasetEntry => typeof (pcf as Partial<IPcfBoundDatasetEntry>).loadView === 'function';

/** The entry of a PCF bound to a host's data-set, in Power Apps and the Portal. */
export class PcfBoundDatasetEntry<IInputs extends IPcfBoundDatasetEntryInputs, TData = unknown> implements IPcfBoundDatasetEntry<IInputs> {
    private _entry: PcfReactEntry<IInputs>;
    private _onConfigureControl: IPcfBoundDatasetEntryParameters<IInputs, TData>['onConfigureControl'];
    private _platform!: PcfBoundDatasetPlatform<TData, IInputs>;
    private _bindingContext!: ComponentFramework.Context<IInputs>;
    //outlives the mounts, so a script gets the config it last set
    private _binding?: PcfBoundDatasetBindings<TData>;

    constructor(parameters: IPcfBoundDatasetEntryParameters<IInputs, TData>) {
        this._onConfigureControl = parameters.onConfigureControl;
        const { isUnavailable, components, mock } = parameters;
        this._entry = new PcfReactEntry<IInputs>({
            ...this._getRenderParameters(parameters),
            isUnavailable: context => isUnavailable ? isUnavailable(context) : this._platform.isUnavailable(context),
            getHeight: context => getPcfHeight(context) ?? this._platform.getHeight(context),
            components,
            mock,
        });
    }

    public async loadView(context: ComponentFramework.Context<IInputs>, hostView: IPcfBoundDatasetHostView): Promise<IPcfBoundDatasetConfig> {
        return await this._getBinding(context).load(getPcfBoundDatasetHost(context)!.datasetControl as IDatasetControl<TData>, hostView);
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        const host = getPcfBoundDatasetHost(context);
        this._platform = host ? new PortalDatasetPlatform(host) : new PowerAppsDatasetPlatform<TData, IInputs>({ context, getBindings: this._getBinding });
        this._entry.init(context, notifyOutputChanged, state, container);
    }

    public updateView(context: ComponentFramework.Context<IInputs>): void {
        this._platform.updateView(context);
        this._entry.updateView(context);
    }

    public getOutputs(): Record<string, never> {
        return this._entry.getOutputs();
    }

    public destroy(): void {
        this._entry.destroy();
        this._platform.destroy();
    }

    private _getRenderParameters(parameters: IPcfBoundDatasetEntryParameters<IInputs, TData>): IPcfReactEntryParameters<IInputs> {
        if (parameters.frame) {
            const { component: Frame, ...frameSettings } = parameters.frame;
            return { onRenderFrame: props => <Frame {...props} platform={this._platform} frame={{ ...props.frame, ...frameSettings }} /> };
        }
        const { onRender, onSetup } = parameters;
        return { onRender: props => <PcfBoundDatasetControl {...props} platform={this._platform} onSetup={onSetup} onRender={onRender} /> };
    }

    private _getBinding = (context: ComponentFramework.Context<IInputs>): PcfBoundDatasetBindings<TData> => {
        this._bindingContext = context;
        return this._binding ??= new PcfBoundDatasetBindings<TData>({
            getBinding: name => (this._bindingContext.parameters as unknown as Record<string, ComponentFramework.PropertyTypes.Property | undefined>)[name]?.raw,
            getScript: () => getPcfDatasetScript(this._bindingContext),
            languageId: context.userSettings.languageId,
            getControl: () => this._onConfigureControl(this._bindingContext),
        });
    };
}
