import type { IPcfDatasetView, PcfDatasetMetadata } from "./PcfDatasetConfig";

/** The `Translations` binding: each key's text by LCID. */
export type PcfDatasetTranslationDictionary = { [key: string]: { [languageId: string]: string } };

export interface IPcfDatasetTranslationsParameters {
    dictionary: PcfDatasetTranslationDictionary;
    languageId: number;
}

type ITranslatableView = Pick<IPcfDatasetView, 'name' | 'group' | 'columns'>;

const FALLBACK_LANGUAGE_ID = '1033';
//{{t 'key'}} or {{t 'key' name: 'value', other: 'value'}}
const TRANSLATION_MARKER = /\{\{\s*t\s+'([^']+)'((?:\s*,?\s*\w+\s*:\s*'[^']*')*)\s*\}\}/g;
const MARKER_VARIABLE = /(\w+)\s*:\s*'([^']*)'/g;
const TEMPLATE_VARIABLE = /\{\{\s*(\w+)\s*\}\}/g;

/** Resolves the `{{t 'key'}}` markers of a binding in the user's language. */
export class PcfDatasetTranslations {
    private _dictionary: PcfDatasetTranslationDictionary;
    private _languageId: string;
    private _missingKeys = new Set<string>();

    constructor(parameters: IPcfDatasetTranslationsParameters) {
        this._dictionary = parameters.dictionary;
        this._languageId = String(parameters.languageId);
    }

    /** A copy of the view with the strings the dataset control reads translated. */
    public translateView<TView extends ITranslatableView>(view: TView): TView {
        return {
            ...view,
            name: this._translate(view.name),
            group: view.group && { ...view.group, name: this._translate(view.group.name) },
            columns: view.columns && this._translateDeep(view.columns),
        };
    }

    public translateMetadata(metadata: PcfDatasetMetadata | undefined): PcfDatasetMetadata | undefined {
        return metadata && this._translateDeep(metadata);
    }

    private _translate(text: string): string {
        return text.replace(TRANSLATION_MARKER, (_marker, key: string, variables: string) => this._getText(key, this._parseVariables(variables)));
    }

    private _translateDeep<T>(value: T): T {
        if (typeof value === 'string') {
            return this._translate(value) as T;
        }
        if (Array.isArray(value)) {
            return value.map(item => this._translateDeep(item)) as T;
        }
        if (value && typeof value === 'object') {
            return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, this._translateDeep(item)])) as T;
        }
        return value;
    }

    private _getText(key: string, variables: Record<string, string>): string {
        const texts = this._dictionary[key];
        if (!texts) {
            if (!this._missingKeys.has(key)) {
                this._missingKeys.add(key);
                console.warn(`The Translations binding has no key '${key}'.`);
            }
            return key;
        }
        const text = texts[this._languageId] ?? texts[FALLBACK_LANGUAGE_ID] ?? Object.values(texts)[0] ?? key;
        //a variable the marker does not set stays, so the provider's values can fill it later
        return text.replace(TEMPLATE_VARIABLE, (template, name: string) => name in variables ? variables[name] : template);
    }

    private _parseVariables(text: string): Record<string, string> {
        return Object.fromEntries([...text.matchAll(MARKER_VARIABLE)].map(([, name, value]) => [name, value]));
    }
}

/** The `Translations` binding's dictionary, in the user's language. */
export const createTranslations = (value: string | null | undefined, languageId: number): PcfDatasetTranslations => new PcfDatasetTranslations({
    dictionary: value ? JSON.parse(value) : {},
    languageId,
});
