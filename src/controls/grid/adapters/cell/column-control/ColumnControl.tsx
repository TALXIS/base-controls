import { Fragment, useMemo } from "react";
import { ValueRenderer, IGridValueRenderer } from "../../value-renderer";
import { useGridCell } from "../root/context";
import { LegacyNestedControl } from "../legacy-nested-control";
import { GridControlContext } from "./context";
import { ColumnControlComponents, IColumnControlComponents } from "./components";

export interface IColumnControlProps {
    components?: Partial<IColumnControlComponents>;
}

/** Decides what the cell's column draws for its value, and draws it. */
export const ColumnControl = (props: IColumnControlProps) => {
    const cell = useGridCell();
    const control = useMemo(() => cell.createControl(), [cell]);
    const components = { ...ColumnControlComponents, ...props.components };
    const controlProps = control.getControlProps();

    const onRenderDefault = (renderProps: IGridValueRenderer) => {
        //a column that named a control of its own
        if (control.isCustomRendererEnabled()) {
            return <LegacyNestedControl controlProps={renderProps} control={control} />;
        }
        return <ValueRenderer {...renderProps} />;
    };

    return <GridControlContext.Provider value={control}>
        {/* keyed: `AutoFocus` only affects a control's first render */}
        <Fragment key={`${cell.isBeingEdited()}`}>{components.onRender(controlProps, onRenderDefault)}</Fragment>
    </GridControlContext.Provider>;
};
