import { IOptionSetComponents } from "./option-set";
import { RendererText, IRendererTextProps } from "./text";
import { RendererLink, IRendererLinkProps } from "./link";
import { RendererLookup, IRendererLookupProps } from "./lookup";
import { RendererFile, IRendererFileProps } from "./file";
import { IAffixIconComponents } from "./affix-icon";

/** The replaceable pieces of a value. */
export interface IValueRendererComponents {
    /** The box the value sits in; its `children` are the icons and the value. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** A text value, or an empty value's stand-in; defaults to `Grid.Ui.ValueRenderer.Text`. */
    onRenderText: (props: IRendererTextProps) => JSX.Element;
    /** One link to an address, a record or nothing; defaults to `Grid.Ui.ValueRenderer.Link`. */
    onRenderLink: (props: IRendererLinkProps) => JSX.Element;
    /** What holds a lookup's links; defaults to `Grid.Ui.ValueRenderer.Lookup`. */
    onRenderLookup: (props: IRendererLookupProps) => JSX.Element;
    /** Defaults to `Grid.Ui.ValueRenderer.File`. */
    onRenderFile: (props: IRendererFileProps) => JSX.Element;
    /** The options of an option set value drawn as tags. */
    options?: Partial<IOptionSetComponents>;
    /** The icons before and after the value. */
    affixIcon?: Partial<IAffixIconComponents>;
}

/** The defaults for {@link IValueRendererComponents}. */
export const ValueRendererComponents: IValueRendererComponents = {
    onRender: props => <div {...props} />,
    onRenderText: props => <RendererText {...props} />,
    onRenderLink: props => <RendererLink {...props} />,
    onRenderLookup: props => <RendererLookup {...props} />,
    /** Defaults to `Grid.Ui.ValueRenderer.File`. */
    onRenderFile: props => <RendererFile {...props} />,
};
