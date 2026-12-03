import * as React from "react";
import { RequiredLevelEnum } from "@talxis/client-metadata";
import { FormV2UiCellComponents, FormV2UiCellRequiredLevel, IFormV2UiCellComponents } from "./components";
import { getCellLabelPosition, getFormV2UiCellStyles } from "./styles";
import { FormV2UiCellLabel } from "./label";
import { useFormV2UiSectionBodyContext } from "../section";
import { Layout } from "../layout";

export interface IFormV2UiCellProps {
    name?: string;
    label?: string;
    colspan?: number;
    rowspan?: number;
    requiredLevel?: RequiredLevelEnum;
    /** Shows the lock beside the label. */
    disabled?: boolean;
    /** Hides the cell with CSS; what is inside stays mounted. */
    hidden?: boolean;
    /** Shown below the control. */
    errorMessage?: string;
    children?: React.ReactNode;
    /** Replacements for its slots. */
    components?: Partial<IFormV2UiCellComponents>;
}

const getRequiredLevel = (requiredLevel: RequiredLevelEnum): FormV2UiCellRequiredLevel => {
    switch (requiredLevel) {
        case RequiredLevelEnum.None:
            return 'none';
        case RequiredLevelEnum.Recommended:
            return 'recommended';
        default:
            return 'required';
    }
};

/** One field with its label. */
export const FormV2UiCell = (props: IFormV2UiCellProps) => {
    const components = { ...FormV2UiCellComponents, ...props.components };
    const section = useFormV2UiSectionBodyContext();
    const { rowspan, label, disabled, hidden, requiredLevel = RequiredLevelEnum.None } = props;
    const styles = getFormV2UiCellStyles({ section, label, rowspan, hidden });

    return components.onRender({
        className: styles.cell,
        'data-id': props.name ? `cell-${props.name}` : undefined,
        style: Layout.getColumnStyles(props.colspan, section?.columnsPerRow),
        children: <>
            {(label || disabled) && <FormV2UiCellLabel
                className={styles.label}
                text={label}
                requiredLevel={getRequiredLevel(requiredLevel)}
                locked={!!disabled}
                isTop={getCellLabelPosition(section) === 'Top'}
                components={components.label} />}
            {components.onRenderControl({
                className: styles.cellControl,
                children: <>
                    {props.children}
                    {props.errorMessage && components.onRenderError({ message: props.errorMessage })}
                </>,
            })}
        </>,
    });
};
