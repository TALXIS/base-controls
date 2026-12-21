import * as React from "react";
import { RequiredLevelEnum } from "@talxis/client-metadata";
import { CellComponents, CellRequiredLevel, ICellComponents } from "./components";
import { getCellLabelPosition, getCellStyles } from "./styles";
import { CellLabel } from "./label";
import { useFormV2UiSectionBodyContext } from "../section";
import { Layout } from "../../layout";
import { CellError } from "./error";

export interface ICellProps {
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
    components?: Partial<ICellComponents>;
}

const getRequiredLevel = (requiredLevel: RequiredLevelEnum): CellRequiredLevel => {
    switch (requiredLevel) {
        case RequiredLevelEnum.None:
            return 'none';
        case RequiredLevelEnum.Recommended:
            return 'recommended';
        default:
            return 'required';
    }
};

const CellRoot = (props: ICellProps) => {
    const components = { ...CellComponents, ...props.components };
    const section = useFormV2UiSectionBodyContext();
    const { rowspan, label, disabled, hidden, requiredLevel = RequiredLevelEnum.None } = props;
    const styles = getCellStyles({ section, label, rowspan, hidden });

    return components.onRender({
        className: styles.cell,
        'data-id': props.name ? `cell-${props.name}` : undefined,
        style: Layout.getColumnStyles(props.colspan, section?.columnsPerRow),
        children: <>
            {(label || disabled) && <CellLabel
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

/** One field with its label. */
export const Cell = Object.assign(CellRoot, {
    /** The error below the control. */
    Error: CellError,
    /** The label with its required mark and lock. */
    Label: CellLabel,
});
