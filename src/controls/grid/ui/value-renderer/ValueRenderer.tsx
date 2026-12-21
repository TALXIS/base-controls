import { Fragment, useMemo } from "react";
import { getClassNames, IAlignment } from "@core";
import { IValueRendererComponents, ValueRendererComponents } from "./components";
import { IFileValue } from "./file";
import { IOptionSetOption, OptionSet } from "./option-set";
import { AffixIcon, IAffixIcon } from "./affix-icon";
import { getValueRendererStyles } from "./styles";
import { RendererText } from "./text";
import { RendererLink } from "./link";
import { RendererLookup } from "./lookup";
import { RendererFile } from "./file";

/** One link of a value: an address it navigates to, a click it runs, or neither. */
export interface IValueRendererLink {
    text: string;
    href?: string;
    onClick?: () => void;
}

/** What a value is drawn as. */
export type IValueRendererValue =
    | { type: 'placeholder'; text: string }
    | { type: 'text'; text: string }
    | { type: 'link'; link: IValueRendererLink }
    | { type: 'lookup'; links: (IValueRendererLink & { key: string })[] }
    | { type: 'file'; file: IFileValue; isImage: boolean }
    | { type: 'options'; options: IOptionSetOption[] };

export interface IValueRendererProps {
    value: IValueRendererValue;
    /** Which edge the value reads from; defaults to `'left'`. */
    alignment?: IAlignment;
    /** Whether the value wraps onto as many lines as it needs. */
    isMultiline?: boolean;
    /** Whether the row grows to fit the value, up to six lines. */
    isAutoHeight?: boolean;
    prefixIcon?: IAffixIcon;
    suffixIcon?: IAffixIcon;
    className?: string;
    components?: Partial<IValueRendererComponents>;
}

const ValueRendererRoot = (props: IValueRendererProps) => {
    const { value, alignment = 'left', isMultiline = false, isAutoHeight = false } = props;
    const components = { ...ValueRendererComponents, ...props.components };
    const styles = useMemo(() => getValueRendererStyles(alignment, isMultiline), [alignment, isMultiline]);

    const renderValue = (): JSX.Element => {
        switch (value.type) {
            case 'placeholder':
                return components.onRenderText({ text: value.text, isMultiline, isAutoHeight, isPlaceholder: true });
            case 'link':
                return components.onRenderLink({ ...value.link, isMultiline, isAutoHeight });
            case 'lookup':
                return components.onRenderLookup({
                    children: value.links.map(({ key, ...link }) => <Fragment key={key}>{components.onRenderLink({ ...link, isMultiline, isAutoHeight })}</Fragment>),
                });
            case 'file':
                return components.onRenderFile({ file: value.file, isImage: value.isImage });
            case 'options':
                return <OptionSet options={value.options} alignment={alignment} components={components.options} />;
            default:
                return components.onRenderText({ text: value.text, isMultiline, isAutoHeight });
        }
    };

    return components.onRender({
        className: getClassNames([styles.valueRendererUi, props.className]),
        children: <>
            {props.prefixIcon && <AffixIcon {...props.prefixIcon} position="prefix" alignment={alignment} components={components.affixIcon} />}
            {renderValue()}
            {props.suffixIcon && <AffixIcon {...props.suffixIcon} position="suffix" alignment={alignment} components={components.affixIcon} />}
        </>,
    });
};

/** A value in its cell, drawn by what it is, between an optional prefix and suffix icon. */
export const ValueRenderer = Object.assign(ValueRendererRoot, {
    /** An icon before or after the value, with the `Icon` its slot draws. */
    AffixIcon,
    /** A text value. */
    Text: RendererText,
    /** One link. */
    Link: RendererLink,
    /** A lookup's links. */
    Lookup: RendererLookup,
    /** A file's link. */
    File: RendererFile,
    /** An option set's values as tags, with the `Option` its slot draws. */
    OptionSet,
});
