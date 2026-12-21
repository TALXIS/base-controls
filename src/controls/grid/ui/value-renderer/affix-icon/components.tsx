import { AffixGlyph } from "./icon";

/** What the affix icon slot is handed. */
export interface IAffixIconRenderProps {
    className: string;
    /** Which side of the value it sits on. */
    position: 'prefix' | 'suffix';
    iconName?: string;
    /** An image drawn in place of a named icon. */
    iconUrl?: string;
    title?: string;
}

/** The replaceable pieces of an icon beside a value. */
export interface IAffixIconComponents {
    /** Defaults to `Grid.Ui.ValueRenderer.AffixIcon.Icon`. */
    onRender: (props: IAffixIconRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IAffixIconComponents}. */
export const AffixIconComponents: IAffixIconComponents = {
    onRender: props => <AffixGlyph {...props} />,
};
