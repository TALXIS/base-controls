import { useMemo } from "react";
import { css } from "@fluentui/react";
import { useTheme } from "@theme";
import type { FormV2UiCellRequiredLevel } from "../components";
import { FormV2UiCellLabelComponents, IFormV2UiCellLabelComponents } from "./components";
import { getFormV2UiCellLabelStyles } from "./styles";

export interface IFormV2UiCellLabelProps {
    text?: string;
    requiredLevel: FormV2UiCellRequiredLevel;
    /** Shows the lock. */
    locked: boolean;
    /** Whether the label sits above the control rather than beside it. */
    isTop: boolean;
    /** Sizes the label against the section. */
    className?: string;
    components?: Partial<IFormV2UiCellLabelComponents>;
}

/** A cell's label with its required mark and lock. */
export const FormV2UiCellLabel = (props: IFormV2UiCellLabelProps) => {
    const { text, requiredLevel } = props;
    const theme = useTheme();
    const styles = useMemo(() => getFormV2UiCellLabelStyles(theme, requiredLevel, props.isTop), [theme, requiredLevel, props.isTop]);
    const components = { ...FormV2UiCellLabelComponents, ...props.components };
    return components.onRender({
        className: css(styles.label, props.className),
        children: <>
            {text && components.onRenderText({ className: styles.text, text })}
            {text && requiredLevel !== 'none' && components.onRenderRequiredMark({ className: styles.requiredMark, requiredLevel })}
            {props.locked && components.onRenderLock({ className: styles.lock })}
        </>,
    });
};
