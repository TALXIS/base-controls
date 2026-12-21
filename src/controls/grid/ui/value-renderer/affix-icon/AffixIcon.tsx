import { useMemo } from "react";
import { css } from "@fluentui/react";
import { IAlignment } from "@core";
import { AffixIconComponents, IAffixIconComponents } from "./components";
import { getAffixIconStyles } from "./styles";
import { AffixGlyph } from "./icon";

/** An icon drawn before or after a value. */
export interface IAffixIcon {
    iconName?: string;
    /** An image drawn in place of a named icon. */
    iconUrl?: string;
    title?: string;
}

export interface IAffixIconProps extends IAffixIcon {
    position: 'prefix' | 'suffix';
    /** The column's alignment, whose edges the icons keep to. */
    alignment?: IAlignment;
    components?: Partial<IAffixIconComponents>;
}

const AffixIconRoot = (props: IAffixIconProps) => {
    const { position, alignment = 'left' } = props;
    const styles = useMemo(() => getAffixIconStyles(position, alignment), [position, alignment]);
    const components = { ...AffixIconComponents, ...props.components };
    return components.onRender({ className: css(styles.affixIcon), position, iconName: props.iconName, iconUrl: props.iconUrl, title: props.title });
};

/** An icon beside a value. */
export const AffixIcon = Object.assign(AffixIconRoot, {
    Icon: AffixGlyph,
});
