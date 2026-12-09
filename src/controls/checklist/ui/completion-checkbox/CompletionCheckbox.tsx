import { useMemo, useState } from "react";
import { css } from "@fluentui/react";
import { useTheme } from "@theme";
import { CompletionCheckboxComponents, ICompletionCheckboxComponents } from "./components";
import { CHECK_HOST_CLASS, getCompletionCheckboxStyles } from "./styles";
import { CheckboxButton } from "./button";
import { CheckboxCheck } from "./check";

export interface ICompletionCheckboxProps {
    isChecked: boolean;
    /** Its accessible name and tooltip. */
    label: string;
    onToggle: () => void;
    disabled?: boolean;
    components?: Partial<ICompletionCheckboxComponents>;
}

const CompletionCheckboxRoot = (props: ICompletionCheckboxProps) => {
    const theme = useTheme();
    const styles = useMemo(() => getCompletionCheckboxStyles(theme), [theme]);
    const components = { ...CompletionCheckboxComponents, ...props.components };
    //only a tick the user just made pops, not one a redrawn row already had
    const [isPopping, setIsPopping] = useState(false);

    const onToggle = () => {
        setIsPopping(!props.isChecked);
        props.onToggle();
    };

    return components.onRender({
        className: css(styles.root, CHECK_HOST_CLASS),
        checked: props.isChecked,
        disabled: props.disabled,
        ariaLabel: props.label,
        title: props.label,
        onToggle,
        children: components.onRenderCheck({ className: css(props.isChecked && isPopping && styles.popped), checked: props.isChecked, isPopping: props.isChecked && isPopping }),
    });
};

/** The round check an item is ticked off with, as Fluent draws a selection check. */
export const CompletionCheckbox = Object.assign(CompletionCheckboxRoot, {
    /** The button with the checkbox role. */
    Button: CheckboxButton,
    /** The check inside it. */
    Check: CheckboxCheck,
});
