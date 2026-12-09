import { useMemo } from "react";
import type { IGridRowSelectionState } from "../../RowSelection";
import { ICheckboxComponents, CheckboxComponents } from "./components";
import { getCheckboxStyles } from "./styles";
import { CheckboxInput } from "./checkbox/CheckboxInput";

export interface ICheckboxProps {
    state: IGridRowSelectionState;
    disabled?: boolean;
    onToggle: () => void;
    components?: Partial<ICheckboxComponents>;
}

const CheckboxRoot = (props: ICheckboxProps) => {
    const styles = useMemo(() => getCheckboxStyles(), []);
    const components = { ...CheckboxComponents, ...props.components };

    return components.onRender({
        className: styles.container,
        children: components.onRenderCheckbox({
            className: styles.checkbox,
            checked: props.state === 'checked',
            indeterminate: props.state === 'indeterminate',
            disabled: props.disabled,
            onToggle: props.onToggle,
        }),
    });
};

/** A row's checkbox. */
export const Checkbox = Object.assign(CheckboxRoot, {
    Checkbox: CheckboxInput,
});
