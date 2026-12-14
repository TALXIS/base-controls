import type { IDatasetControl } from '@controls/dataset-control';
import { IPcfReactEntryUnavailableParameters, PcfReactEntry } from '../../root';
import { createTranslations, getPcfBindingScript, IPcfBindingEntryInputs, IPcfBindingConfig, isNewForm, isPartEnabled, parseMetadata, runConfigScript } from '../PcfDatasetControlEntry';
import type { IPcfFieldBindingFrameProps, IPcfFieldBindingParts, PcfFieldBindingFrameHost, PcfFieldBindingProviderKind } from './PcfFieldBindingFrame';

type TwoOptionsProperty = ComponentFramework.PropertyTypes.TwoOptionsProperty;

export interface IPcfFieldBindingEntryInputs extends IPcfBindingEntryInputs {
    /** JSON `IPcfBindingView[]`. */
    Views?: ComponentFramework.PropertyTypes.StringProperty;
    DataProvider: ComponentFramework.PropertyTypes.EnumProperty<PcfFieldBindingProviderKind>;
    EnableViewSwitcher?: TwoOptionsProperty;
    EnableQuickFind?: TwoOptionsProperty;
    EnableCommandBar?: TwoOptionsProperty;
    EnableEditColumns?: TwoOptionsProperty;
}

export interface IPcfFieldBindingEntryParameters<TData = unknown> {
    /** Made by `createPcfFieldBindingFrame` at module level. */
    frame: PcfFieldBindingFrameHost<TData>;
    /** Laid over the default, which shows `PcfUnavailable` on a new form. */
    unavailable?: Partial<IPcfReactEntryUnavailableParameters>;
}

/** The entry of a PCF bound to a field, showing the views its `Views` binding lists. */
export class PcfFieldBindingEntry<IInputs extends IPcfFieldBindingEntryInputs, TData = unknown> extends PcfReactEntry<IInputs, Record<string, never>, IPcfFieldBindingFrameProps<TData>> {
    private _config?: IPcfBindingConfig<TData>;

    constructor(parameters: IPcfFieldBindingEntryParameters<TData>) {
        super({ frameProps: { frame: parameters.frame, title: 'Dataset control' }, unavailable: { isUnavailable: isNewForm, ...parameters.unavailable } });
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

    private _getParts(context: ComponentFramework.Context<IInputs>): IPcfFieldBindingParts {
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
