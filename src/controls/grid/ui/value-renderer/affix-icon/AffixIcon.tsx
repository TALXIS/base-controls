import { useMemo } from "react";
import { css } from "@fluentui/react";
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
    components?: Partial<IAffixIconComponents>;
}

const AffixIconRoot = (props: IAffixIconProps) => {
    const styles = useMemo(() => getAffixIconStyles(), []);
    const components = { ...AffixIconComponents, ...props.components };
    return components.onRender({ className: css(styles.affixIcon), position: props.position, iconName: props.iconName, iconUrl: props.iconUrl, title: props.title });
};

/** An icon beside a value. */
export const AffixIcon = Object.assign(AffixIconRoot, {
    Icon: AffixGlyph,
});
