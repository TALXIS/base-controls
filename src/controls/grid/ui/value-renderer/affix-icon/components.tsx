import { css, Icon } from "@fluentui/react";

/** What the affix icon slot is handed. */
export interface ICellUiAffixIconRenderProps {
    className: string;
    /** Which side of the value it sits on. */
    position: 'prefix' | 'suffix';
    iconName?: string;
    /** An image drawn in place of a named icon. */
    iconUrl?: string;
    title?: string;
}

/** The replaceable pieces of an icon beside a value. */
export interface ICellUiAffixIconComponents {
    onRender: (props: ICellUiAffixIconRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICellUiAffixIconComponents}. */
export const CellUiAffixIconComponents: ICellUiAffixIconComponents = {
    onRender: props => <Icon className={css(props.className)} title={props.title} iconName={props.iconName} imageProps={props.iconUrl ? { src: props.iconUrl } : undefined} />,
};
