import { useMemo } from "react";
import type { IGridRowSelectionState } from "../../RowSelection";
import { IHeaderCheckboxComponents, HeaderCheckboxComponents } from "./components";
import { getHeaderCheckboxStyles } from "./styles";
import { HeaderCheckboxInput } from "./checkbox";

export interface IHeaderCheckboxProps {
    state: IGridRowSelectionState;
    isCheckboxVisible: boolean;
    onChange: (checked: boolean) => void;
    components?: Partial<IHeaderCheckboxComponents>;
}

const HeaderCheckboxRoot = (props: IHeaderCheckboxProps) => {
    const styles = useMemo(() => getHeaderCheckboxStyles(), []);
    const components = { ...HeaderCheckboxComponents, ...props.components };

    return components.onRender({
        className: styles.container,
        children: props.isCheckboxVisible && components.onRenderCheckbox({
            className: styles.checkbox,
            checked: props.state === 'checked',
            indeterminate: props.state === 'indeterminate',
            onToggle: () => props.onChange(props.state === 'unchecked'),
        }),
    });
};

/** The checkbox that selects every row, and clears them. */
export const HeaderCheckbox = Object.assign(HeaderCheckboxRoot, {
    Checkbox: HeaderCheckboxInput,
});
