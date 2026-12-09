import { useMemo } from "react";
import { getClassNames } from "@core";
import { ICellContainerComponents, CellContainerComponents } from "./components";
import { getCellContainerStyles } from "./styles";

export interface ICellContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    components?: Partial<ICellContainerComponents>;
}

/** The element a task's row commands are drawn in, spanning the cell. */
export const CellContainer = (props: ICellContainerProps) => {
    const { components: _, className, ...containerProps } = props;
    const components = { ...CellContainerComponents, ...props.components };
    const styles = useMemo(() => getCellContainerStyles(), []);
    return components.onRender({ ...containerProps, className: getClassNames([className, styles.container]) });
};
