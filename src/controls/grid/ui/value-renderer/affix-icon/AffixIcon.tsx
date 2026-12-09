import { useMemo } from "react";
import { css } from "@fluentui/react";
import { CellUiAffixIconComponents, ICellUiAffixIconComponents } from "./components";
import { getCellUiAffixIconStyles } from "./styles";

/** An icon drawn before or after a value. */
export interface ICellUiAffixIcon {
    iconName?: string;
    /** An image drawn in place of a named icon. */
    iconUrl?: string;
    title?: string;
}

export interface ICellUiAffixIconProps extends ICellUiAffixIcon {
    position: 'prefix' | 'suffix';
    components?: Partial<ICellUiAffixIconComponents>;
}

/** An icon beside a value. */
export const CellUiAffixIcon = (props: ICellUiAffixIconProps) => {
    const styles = useMemo(() => getCellUiAffixIconStyles(), []);
    const components = { ...CellUiAffixIconComponents, ...props.components };
    return components.onRender({ className: css(styles.affixIcon), position: props.position, iconName: props.iconName, iconUrl: props.iconUrl, title: props.title });
};
