import { useMemo } from "react";
import { css } from "@fluentui/react";
import { useTheme } from "@theme";
import type { CellRequiredLevel } from "../components";
import { CellLabelComponents, ICellLabelComponents } from "./components";
import { getCellLabelStyles } from "./styles";
import { LabelText } from "./text";
import { RequiredMark } from "./required-mark";
import { LabelLock } from "./lock";

export interface ICellLabelProps {
    text?: string;
    requiredLevel: CellRequiredLevel;
    /** Shows the lock. */
    locked: boolean;
    /** Whether the label sits above the control rather than beside it. */
    isTop: boolean;
    /** Sizes the label against the section. */
    className?: string;
    components?: Partial<ICellLabelComponents>;
}

const CellLabelRoot = (props: ICellLabelProps) => {
    const { text, requiredLevel } = props;
    const theme = useTheme();
    const styles = useMemo(() => getCellLabelStyles(theme, requiredLevel, props.isTop), [theme, requiredLevel, props.isTop]);
    const components = { ...CellLabelComponents, ...props.components };
    return components.onRender({
        className: css(styles.label, props.className),
        children: <>
            {text && components.onRenderText({ className: styles.text, text })}
            {text && requiredLevel !== 'none' && components.onRenderRequiredMark({ className: styles.requiredMark, requiredLevel })}
            {props.locked && components.onRenderLock({ className: styles.lock })}
        </>,
    });
};

/** A cell's label with its required mark and lock. */
export const CellLabel = Object.assign(CellLabelRoot, {
    /** The label's text. */
    Text: LabelText,
    /** The required mark beside the text. */
    RequiredMark,
    /** The lock shown while the field cannot be changed. */
    Lock: LabelLock,
});
