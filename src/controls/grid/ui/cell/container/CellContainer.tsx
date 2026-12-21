import { useTheme } from "@theme";
import { useMemo } from "react";

import { getClassNames } from "@core";
import { CellContainerComponents, ICellContainerComponents } from "./components";
import { CELL_CONTAINER_CLASS, getCellContainerStyles } from "./styles";

export interface ICellContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    components?: Partial<ICellContainerComponents>;
}

/** The element a cell's content is drawn in. */
export const CellContainer = (props: ICellContainerProps) => {
    const { className, components: _, ...divProps } = props;
    const components = { ...CellContainerComponents, ...props.components };
    //whatever the cell was drawn in
    const theme = useTheme();
    const styles = useMemo(() => getCellContainerStyles(theme), [theme]);

    return components.onRender({ ...divProps, className: getClassNames([CELL_CONTAINER_CLASS, styles.cellContainer, className]) });
};
