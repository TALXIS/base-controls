import { useMemo } from "react";
import { useCompact } from "@ui";
import { DatasetControlUiHeaderButtonComponents, IDatasetControlUiHeaderButtonComponents } from "./components";
import { getDatasetControlUiHeaderButtonStyles } from "./styles";

/** Props for a button in the header. */
export interface IDatasetControlUiHeaderButtonProps {
    /** The button's text. */
    text: string;
    /** The Fluent icon's name. */
    iconName: string;
    onClick: () => void;
    disabled?: boolean;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlUiHeaderButtonComponents>;
}

/** A button in the header; only its icon, with the text as a tooltip, while compact. */
export const DatasetControlUiHeaderButton = (props: IDatasetControlUiHeaderButtonProps) => {
    const components = { ...DatasetControlUiHeaderButtonComponents, ...props.components };
    const styles = useMemo(() => getDatasetControlUiHeaderButtonStyles(), []);
    const isCompact = useCompact();
    //always wrapped, so the button is not remounted when it turns compact
    return components.onRender({
        content: isCompact ? props.text : undefined,
        setAriaDescribedBy: false,
        hostClassName: styles.tooltipHost,
        children: components.onRenderButton({
            className: styles.button,
            text: isCompact ? undefined : props.text,
            ariaLabel: props.text,
            iconProps: { iconName: props.iconName },
            onClick: props.onClick,
            disabled: props.disabled,
        }),
    });
};
