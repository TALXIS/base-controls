import React, { useMemo } from "react";
import { getClassNames, IAlignment } from "@core";
import { CellControlComponents, ICellControlComponents } from "./components";
import { getCellControlStyles } from "./styles";

export interface ICellControlProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Which edge the value reads from. */
    alignment?: IAlignment;
    components?: Partial<ICellControlComponents>;
}

/** The room a cell's value is drawn in. */
export const CellControl = (props: ICellControlProps) => {
    const { alignment = 'left', className, components: _, ...divProps } = props;
    const components = { ...CellControlComponents, ...props.components };
    const styles = useMemo(() => getCellControlStyles(alignment), [alignment]);

    return components.onRender({ ...divProps, className: getClassNames([styles.control, className]) });
};
