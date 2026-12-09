import { Fragment, useMemo } from "react";
import { getClassNames, IAlignment } from "@core";
import { ICellUiValueRendererComponents, CellUiValueRendererComponents } from "./components";
import { IFileValue } from "./field-file";
import { IOptionSetRendererOption, OptionSetRenderer } from "./option-set-renderer";
import { CellUiAffixIcon, ICellUiAffixIcon } from "./affix-icon";
import { getCellUiValueRendererStyles } from "./styles";

/** One link of a value: an address it navigates to, a click it runs, or neither. */
export interface ICellUiValueRendererLink {
    text: string;
    href?: string;
    onClick?: () => void;
}

/** What a value is drawn as. */
export type ICellUiValueRendererValue =
    | { type: 'placeholder'; text: string }
    | { type: 'text'; text: string }
    | { type: 'link'; link: ICellUiValueRendererLink }
    | { type: 'lookup'; links: (ICellUiValueRendererLink & { key: string })[] }
    | { type: 'file'; file: IFileValue; isImage: boolean }
    | { type: 'options'; options: IOptionSetRendererOption[] };

export interface ICellUiValueRendererProps {
    value: ICellUiValueRendererValue;
    /** Which edge the value reads from; defaults to `'left'`. */
    alignment?: IAlignment;
    /** Whether the value wraps onto as many lines as it needs. */
    isMultiline?: boolean;
    prefixIcon?: ICellUiAffixIcon;
    suffixIcon?: ICellUiAffixIcon;
    className?: string;
    components?: Partial<ICellUiValueRendererComponents>;
}

/** A value in its cell, drawn by what it is, between an optional prefix and suffix icon. */
export const CellUiValueRenderer = (props: ICellUiValueRendererProps) => {
    const { value, alignment = 'left', isMultiline = false } = props;
    const components = { ...CellUiValueRendererComponents, ...props.components };
    const styles = useMemo(() => getCellUiValueRendererStyles(alignment, isMultiline), [alignment, isMultiline]);

    const renderValue = (): JSX.Element => {
        switch (value.type) {
            case 'placeholder':
                return components.onRenderText({ text: value.text, isMultiline, isPlaceholder: true });
            case 'link':
                return components.onRenderLink({ ...value.link, isMultiline });
            case 'lookup':
                return components.onRenderLookup({
                    children: value.links.map(({ key, ...link }) => <Fragment key={key}>{components.onRenderLink({ ...link, isMultiline })}</Fragment>),
                });
            case 'file':
                return components.onRenderFile({ file: value.file, isImage: value.isImage });
            case 'options':
                return <OptionSetRenderer options={value.options} alignment={alignment} components={components.options} />;
            default:
                return components.onRenderText({ text: value.text, isMultiline });
        }
    };

    return components.onRender({
        className: getClassNames([styles.valueRendererUi, props.className]),
        children: <>
            {props.prefixIcon && <CellUiAffixIcon {...props.prefixIcon} position="prefix" components={components.affixIcon} />}
            {renderValue()}
            {props.suffixIcon && <CellUiAffixIcon {...props.suffixIcon} position="suffix" components={components.affixIcon} />}
        </>,
    });
};
