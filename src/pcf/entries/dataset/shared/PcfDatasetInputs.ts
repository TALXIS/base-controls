import type { IPcfReactEntryInputs } from '../../base';

type StringProperty = ComponentFramework.PropertyTypes.StringProperty;

/** A Yes/No binding declared as an `Enum`. */
export type PcfFlagProperty = ComponentFramework.PropertyTypes.EnumProperty<'true' | 'false'>;

/** The manifest inputs both dataset PCFs read. */
export interface IPcfDatasetEntryInputs extends IPcfReactEntryInputs {
    /** JSON entity metadata, set on the provider. */
    EntityMetadata?: StringProperty;
    /** JSON `PcfDatasetTranslationDictionary`, read by `{{t 'key'}}` in the other bindings. */
    Translations?: StringProperty;
    ClientApiWebresourceName?: StringProperty;
    /** Called with `IPcfDatasetScriptParameters` on every mount, before the data loads. */
    ClientApiFunctionName?: StringProperty;
}

export const isUnset = (value: unknown): value is null | undefined | '' => value === null || value === undefined || value === '';

export const toFlag = (value: unknown): boolean | undefined => isUnset(value) ? undefined : value === true || value === 'true';

//an unset entry would hide the default it is spread over
export const withoutUnset = <T extends object>(value: T): T => Object.fromEntries(Object.entries(value).filter(([, entry]) => !isUnset(entry))) as T;
