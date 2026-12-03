import { IOptionSetRendererComponents } from "./option-set-renderer";
import { FieldText, IFieldTextProps } from "./field-text";
import { FieldLink, IFieldLinkProps } from "./field-link";
import { FieldLookup, IFieldLookupProps } from "./field-lookup";
import { FieldFile, IFieldFileProps } from "./field-file";
import { ICellUiAffixIconComponents } from "./affix-icon";

/** The replaceable pieces of a value. */
export interface ICellUiValueRendererComponents {
    /** The box the value sits in; its `children` are the icons and the value. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** A text value, or with `isPlaceholder` what an empty value shows in place of itself. */
    onRenderText: (props: IFieldTextProps) => JSX.Element;
    /** One link: an address it navigates to, a record it opens, or neither. */
    onRenderLink: (props: IFieldLinkProps) => JSX.Element;
    /** What holds a lookup's links, however many records it names. */
    onRenderLookup: (props: IFieldLookupProps) => JSX.Element;
    onRenderFile: (props: IFieldFileProps) => JSX.Element;
    /** The options of an option set value drawn as tags. */
    options?: Partial<IOptionSetRendererComponents>;
    /** The icons before and after the value. */
    affixIcon?: Partial<ICellUiAffixIconComponents>;
}

/** The defaults for {@link ICellUiValueRendererComponents}. */
export const CellUiValueRendererComponents: ICellUiValueRendererComponents = {
    onRender: props => <div {...props} />,
    onRenderText: props => <FieldText {...props} />,
    onRenderLink: props => <FieldLink {...props} />,
    onRenderLookup: props => <FieldLookup {...props} />,
    onRenderFile: props => <FieldFile {...props} />,
};
