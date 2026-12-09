import { useMemo } from "react";
import { useCompact } from "@ui";
import { HeaderButtonComponents, IHeaderButtonComponents } from "./components";
import { getHeaderButtonStyles } from "./styles";
import { CommandButton } from "./command-button";

/** Props for a button in the header. */
export interface IHeaderButtonProps {
    /** The button's text. */
    text: string;
    /** The Fluent icon's name. */
    iconName: string;
    onClick: () => void;
    disabled?: boolean;
    /** Replacements for its slots. */
    components?: Partial<IHeaderButtonComponents>;
}

const HeaderButtonRoot = (props: IHeaderButtonProps) => {
    const components = { ...HeaderButtonComponents, ...props.components };
    const styles = useMemo(() => getHeaderButtonStyles(), []);
    const isCompact = useCompact();
    return components.onRender({
        className: styles.datasetControlHeaderButton,
        text: props.text,
        iconName: props.iconName,
        isCompact,
        disabled: props.disabled,
        onClick: props.onClick,
    });
};

/** A button in the header; only its icon, with the text as a tooltip, while compact. */
export const HeaderButton = Object.assign(HeaderButtonRoot, {
    CommandButton,
});
