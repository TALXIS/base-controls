import { useMemo, useState } from "react";
import { Layer } from "@fluentui/react";
import { components, MultiValueProps, OptionProps } from "react-select";
import AsyncSelect from "react-select/async";
import { useTheme } from "@theme";
import { LookupManySelectContext, useLookupManySelectContext } from "../context";
import { getSelectStyles } from "../styles";
import type { ISelectRenderProps } from "../components";

type Reference = ComponentFramework.EntityReference;

//react-select remounts a slot whose component changes
const MultiValue = (props: MultiValueProps<Reference, true, never>) => <>{useLookupManySelectContext().renderPill(props.data, !!props.isDisabled)}</>;
const Option = (props: OptionProps<Reference, true, never>) => <components.Option {...props}>{useLookupManySelectContext().renderOption(props.data)}</components.Option>;
const SELECT_COMPONENTS = { MultiValue, Option, IndicatorsContainer: () => null };

/** A react-select picker of records, searched as the user types. */
export const SelectPicker = (props: ISelectRenderProps) => {
    const theme = useTheme();
    const styles = useMemo(() => getSelectStyles(theme, props.isMenuPopup), [theme, props.isMenuPopup]);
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
