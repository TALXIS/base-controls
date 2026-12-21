import React, { forwardRef, useMemo } from "react";
import { DirectionalHint } from "@fluentui/react";
import { components as selectComponents, GroupBase, SelectInstance } from "react-select";
import AsyncSelect from "react-select/async";
import { AsyncProps } from "react-select/dist/declarations/src/useAsync";
import { Callout } from "@ui";
import { useAppTheme, useTheme } from "@theme";
import { ColumnsSelectorComponents, IColumnsSelectorComponents } from "./components";
import { getColumnsSelectorStyles } from "./styles";
import { SelectorLabel } from "./label";
import { SelectorOption } from "./option";

/** Props for the select the column editor's pickers are built on. */
export interface IColumnsSelectorProps<TOption, IsMulti extends boolean = false> extends Omit<AsyncProps<TOption, IsMulti, GroupBase<TOption>>, 'components'> {
    /** Drawn above the selector. */
    label?: string;
    /** Shown when no option matches. */
    noResultsText: string;
    /** Shown in the menu while the options load. */
    loadingText: string;
    /** What an option's tooltip says; its label when left out. */
    getOptionTooltip?: (option: TOption) => string;
    /** Replacements for its slots. */
    components?: Partial<IColumnsSelectorComponents<TOption>>;
}

const ColumnsSelectorWithRef = <TOption, IsMulti extends boolean = false>(props: IColumnsSelectorProps<TOption, IsMulti>, ref: React.Ref<SelectInstance<TOption, IsMulti>>) => {
    const { label, noResultsText, loadingText, getOptionTooltip, components: componentsProp, ...selectProps } = props;
    const components = { ...ColumnsSelectorComponents, ...componentsProp } as IColumnsSelectorComponents<TOption>;
    const theme = useTheme();
    const appTheme = useAppTheme();
    const styles = useMemo(() => getColumnsSelectorStyles(), []);
    const id = useMemo(() => `selector-${crypto.randomUUID()}`, []);

    //memoized so react-select keeps the menu mounted while its options load
    const Menu = useMemo(() => React.memo((menuProps: any) => <Callout directionalHint={DirectionalHint.leftTopEdge} target={`#${id}`}>
        <selectComponents.Menu {...menuProps} />
    </Callout>), [id]);

    const select = <AsyncSelect<TOption, IsMulti, GroupBase<TOption>>
        id={id}
        ref={ref}
        isClearable={false}
        defaultOptions
        maxMenuHeight={600}
        noOptionsMessage={() => noResultsText}
        loadingMessage={() => loadingText}
        styles={{
            option: base => ({ ...base, padding: 0, cursor: 'pointer' }),
            menu: () => ({ width: 300, color: appTheme.semanticColors.bodyText }),
            menuList: base => ({ ...base, scrollbarWidth: 'thin' }),
        }}
        theme={base => ({
            ...base,
            colors: {
                ...base.colors,
                neutral0: theme.semanticColors.inputBackground,
                neutral5: theme.semanticColors.disabledBackground,
                neutral10: theme.palette.neutralLighter,
                neutral20: theme.semanticColors.inputBorder,
                neutral30: theme.semanticColors.inputBorderHovered,
                neutral40: theme.palette.neutralSecondary,
                neutral50: theme.semanticColors.inputPlaceholderText,
                neutral60: theme.palette.neutralSecondary,
                neutral70: theme.palette.neutralPrimaryAlt,
                neutral80: theme.semanticColors.inputText,
                neutral90: theme.palette.neutralPrimary,
                danger: theme.semanticColors.errorText,
                primary: theme.palette.themePrimary,
                primary75: theme.palette.themeLighterAlt,
                primary50: theme.palette.themeLight,
                primary25: theme.palette.themeLighter,
            },
        })}
        components={{
            Menu,
            Option: optionProps => <selectComponents.Option {...optionProps}>
                {components.onRenderOption({ className: styles.option, option: optionProps.data, text: optionProps.label, tooltip: getOptionTooltip?.(optionProps.data) ?? optionProps.label })}
            </selectComponents.Option>,
        }}
        {...selectProps} />;

    return components.onRender({
        className: styles.selector,
        children: <>
            {label && components.onRenderLabel({ className: styles.label, text: label })}
            {components.onRenderSelector({ children: select })}
        </>,
    });
};

const ColumnsSelectorRoot = forwardRef(ColumnsSelectorWithRef) as <TOption, IsMulti extends boolean = false>(
    props: IColumnsSelectorProps<TOption, IsMulti> & { ref?: React.Ref<SelectInstance<TOption, IsMulti>> }
) => JSX.Element | null;

/** An async, searchable selector whose menu opens beside it. */
export const ColumnsSelector = Object.assign(ColumnsSelectorRoot, {
    /** The label above the select. */
    Label: SelectorLabel,
    /** One option. */
    Option: SelectorOption,
});
