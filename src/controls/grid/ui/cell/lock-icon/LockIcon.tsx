import { useTheme } from "@theme";
import { useMemo } from "react";

import { css } from "@fluentui/react";
import { IAlignment } from "@core";
import { CellUiLockIconComponents, ICellUiLockIconComponents } from "./components";
import { getCellUiLockIconStyles } from "./styles";

export interface ICellUiLockIconProps {
    /** Why the value cannot be changed, shown in the tooltip. */
    message?: string;
    /** Which edge the cell's value reads from. */
    alignment?: IAlignment;
    /** Put on the icon's root, alongside its own class. */
    className?: string;
    components?: Partial<ICellUiLockIconComponents>;
}

/** What says a cell's value cannot be changed. */
export const CellUiLockIcon = (props: ICellUiLockIconProps) => {
    const theme = useTheme();
    const { alignment = 'left' } = props;
    const styles = useMemo(() => getCellUiLockIconStyles(theme, alignment), [theme, alignment]);
    const components = { ...CellUiLockIconComponents, ...props.components };

    return components.onRender({ className: css(styles.root, props.className), message: props.message });
};
