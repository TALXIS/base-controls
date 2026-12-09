import { useMemo } from "react";
import { IGridRowSelectionState } from "../../GridRowSelection";
import { IRowSelectionUiCheckboxComponents, RowSelectionUiCheckboxComponents } from "./components";
import { getRowSelectionUiCheckboxStyles } from "./styles";

export interface IRowSelectionUiCheckboxProps {
    state: IGridRowSelectionState;
    disabled?: boolean;
    onToggle: () => void;
    components?: Partial<IRowSelectionUiCheckboxComponents>;
}

/** A row's checkbox. */
export const RowSelectionUiCheckbox = (props: IRowSelectionUiCheckboxProps) => {
    const styles = useMemo(() => getRowSelectionUiCheckboxStyles(), []);
    const components = { ...RowSelectionUiCheckboxComponents, ...props.components };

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
