import { useMemo } from "react";
import { css } from "@fluentui/react";
import { useTheme } from "@theme";
import { ICompactButtonComponents, CompactButtonComponents } from "./components";
import { getCompactButtonStyles } from "./styles";
import { IconButton } from "./icon-button";

/** Props for the button the quick find draws while it is compact. */
export interface ICompactButtonProps {
    /** The button's tooltip and accessible name. */
    text: string;
    /** Whether the field holds a query, which the button marks with a dot. */
    hasValue?: boolean;
    /** Disables the button. */
    disabled?: boolean;
    /** Expands the search field. */
    onClick: () => void;
    /** Replacements for its slots. */
    components?: Partial<ICompactButtonComponents>;
}

const CompactButtonRoot = (props: ICompactButtonProps) => {
    const components = { ...CompactButtonComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getCompactButtonStyles(theme), [theme]);
    return components.onRender({
        className: css(props.hasValue && styles.hasValue),
        text: props.text,
        hasValue: !!props.hasValue,
        disabled: props.disabled,
        onExpand: props.onClick,
    });
};

/** A search icon button that stands in for the quick find while it is compact. */
export const CompactButton = Object.assign(CompactButtonRoot, {
    IconButton,
});
