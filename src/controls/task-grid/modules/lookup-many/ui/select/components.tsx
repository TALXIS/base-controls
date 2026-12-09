import { useMemo, useState } from "react";
import { Layer } from "@fluentui/react";
import { components, MultiValueProps, OptionProps } from "react-select";
import AsyncSelect from "react-select/async";
import { useTheme } from "@theme";
import { ILookupManyUiPillProps, LookupManyUiPill } from "../lookup-many-pill";
import { LookupManySelectContext, useLookupManySelectContext } from "./context";
import { getLookupManyUiSelectStyles } from "./styles";

type Reference = ComponentFramework.EntityReference;

/** What the picker is handed. */
export interface ILookupManyUiSelectRenderProps {
    value: Reference[];
    disabled?: boolean;
    autoFocus?: boolean;
    placeholder: string;
    /** What the search starts with. */
    defaultSearchQuery?: string;
    noRecordsFoundText: string;
    loadingText: string;
    /** Draws as a field whose records open in a popup over the page. */
    isMenuPopup: boolean;
    /** Returns the records matching what the user typed. */
    search: (query: string) => Promise<Reference[]>;
    /** Gives the record's id, the same for a picked and an offered record. */
    getId: (reference: Reference) => string;
    onChange: (value: Reference[]) => void;
    /** Draws a picked record. */
    renderPill: (reference: Reference, disabled: boolean) => React.ReactNode;
    /** Draws an offered record's content. */
    renderOption: (reference: Reference) => React.ReactNode;
}

/** What an offered record's content is handed. */
export interface ILookupManyUiSelectOptionRenderProps {
    reference: Reference;
    text: string;
}

/** The replaceable pieces of {@link LookupManySelect}. */
export interface ILookupManyUiSelectComponents {
    onRender: (props: ILookupManyUiSelectRenderProps) => JSX.Element | null;
    /** One picked record, handed `onRemove`. */
    onRenderPill: (props: ILookupManyUiPillProps) => JSX.Element;
    /** One offered record's content. */
    onRenderOption: (props: ILookupManyUiSelectOptionRenderProps) => JSX.Element;
}

//react-select remounts a slot whose component changes
const MultiValue = (props: MultiValueProps<Reference, true, never>) => <>{useLookupManySelectContext().renderPill(props.data, !!props.isDisabled)}</>;
const Option = (props: OptionProps<Reference, true, never>) => <components.Option {...props}>{useLookupManySelectContext().renderOption(props.data)}</components.Option>;
const SELECT_COMPONENTS = { MultiValue, Option, IndicatorsContainer: () => null };

const LookupManyAsyncSelect = (props: ILookupManyUiSelectRenderProps) => {
    const theme = useTheme();
    const styles = useMemo(() => getLookupManyUiSelectStyles(theme, props.isMenuPopup), [theme, props.isMenuPopup]);
    const [menuPortal, setMenuPortal] = useState<HTMLDivElement | null>(null);
    const [isMenuOpen, setIsMenuOpen] = useState(true);
    const context = useMemo(() => ({ renderPill: props.renderPill, renderOption: props.renderOption }), [props.renderPill, props.renderOption]);
    return <LookupManySelectContext.Provider value={context}>
        {/* a callout around a Fluent layer counts a pick as inside */}
        {props.isMenuPopup && <Layer><div ref={setMenuPortal} /></Layer>}
        <AsyncSelect<Reference, true, never>
            isMulti
            isDisabled={props.disabled}
            autoFocus={props.autoFocus}
            defaultInputValue={props.defaultSearchQuery}
            menuIsOpen={!props.disabled && (!props.isMenuPopup || isMenuOpen)}
            onMenuOpen={() => setIsMenuOpen(true)}
            onMenuClose={() => setIsMenuOpen(false)}
            menuPortalTarget={props.isMenuPopup ? menuPortal : undefined}
            openMenuOnFocus
            menuPosition={props.isMenuPopup ? 'fixed' : 'absolute'}
            value={props.value}
            placeholder={props.placeholder}
            isClearable={false}
            closeMenuOnSelect={false}
            backspaceRemovesValue
            defaultOptions={!props.disabled}
            noOptionsMessage={() => props.noRecordsFoundText}
            loadingMessage={() => props.loadingText}
            getOptionValue={props.getId}
            getOptionLabel={reference => reference.name ?? ''}
            loadOptions={props.search}
            onChange={picked => props.onChange([...picked])}
            styles={styles}
            components={SELECT_COMPONENTS} />
    </LookupManySelectContext.Provider>;
};

/** The defaults for {@link ILookupManyUiSelectComponents}. */
export const LookupManyUiSelectComponents: ILookupManyUiSelectComponents = {
    onRender: props => <LookupManyAsyncSelect {...props} />,
    onRenderPill: props => <LookupManyUiPill {...props} />,
    onRenderOption: props => <span>{props.text}</span>,
};
