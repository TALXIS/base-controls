import { useEffect, useRef } from "react";
import type { IDataProvider } from "@talxis/client-libraries";
import { ISelectComponents, SelectComponents } from "./components";
import { SelectPicker } from "./picker";
import { SelectOption } from "./option";
import { ColorfulOption } from "./colorful-option";
import { PersonOption } from "./person-option";

type Reference = ComponentFramework.EntityReference;

/** Props for {@link Select}. */
export interface ISelectProps {
    /** Searched as the user types, for the records that can be picked. */
    dataProvider?: IDataProvider;
    value?: Reference[];
    disabled?: boolean;
    autoFocus?: boolean;
    /** What the search starts with, such as the key that opened the picker. */
    defaultSearchQuery?: string;
    noRecordsFoundText: string;
    loadingText: string;
    /** The accessible name of a pick's remove button. */
    getRemoveText: (reference: Reference) => string;
    components?: Partial<ISelectComponents>;
    placeholder?: string;
    /** Draws as a field whose records open in a popup over the page. */
    isMenuPopup?: boolean;
    onChange?: (value: Reference[]) => void;
}

//a task's stored references come back lowercased, the offered records keep their case
const getId = (reference: Reference): string => reference.id.guid.toLowerCase();

const SelectRoot = (props: ISelectProps) => {
    const components = { ...SelectComponents, ...props.components };
    const value = props.value ?? [];
    const isMountedRef = useRef(true);
    useEffect(() => () => { isMountedRef.current = false; }, []);

    const search = async (query: string): Promise<Reference[]> => {
        const provider = props.dataProvider;
        if (!provider) {
            return [];
        }
        provider.setSearchQuery(query);
        const records = await provider.refresh();
        return isMountedRef.current ? records.map(record => ({ ...record.getNamedReference(), data: record.getRawData() }) as Reference) : [];
    };

    const onRemove = (reference: Reference) => props.onChange?.(value.filter(picked => getId(picked) !== getId(reference)));

    return components.onRender({
        value,
        disabled: props.disabled,
        autoFocus: props.autoFocus,
        placeholder: props.placeholder ?? '',
        defaultSearchQuery: props.defaultSearchQuery,
        noRecordsFoundText: props.noRecordsFoundText,
        loadingText: props.loadingText,
        isMenuPopup: !!props.isMenuPopup,
        search,
        getId,
        onChange: picked => props.onChange?.(picked),
        renderPill: (reference, disabled) => components.onRenderPill({ reference, onRemove: disabled ? undefined : onRemove, removeText: props.getRemoveText(reference) }),
        renderOption: reference => components.onRenderOption({ reference, text: reference.name ?? '' }),
    });
};

/** A multi-record picker over any provider, its picks wrapping above the records it offers. */
export const Select = Object.assign(SelectRoot, {
    /** A react-select picker of records, searched as the user types. */
    Picker: SelectPicker,
    /** An offered record's name. */
    Option: SelectOption,
    /** A record offered with a dot in its colour. */
    ColorfulOption,
    /** A person offered with their avatar. */
    PersonOption,
});
