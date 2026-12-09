import { useTheme } from "@theme";
import { useMemo } from "react";

import { css } from "@fluentui/react";
import { IAlignment } from "@core";
import { LockIconComponents, ILockIconComponents } from "./components";
import { getLockIconStyles } from "./styles";
import { LockGlyph } from "./icon";

export interface ILockIconProps {
    /** Why the value cannot be changed, shown in the tooltip. */
    message?: string;
    /** Which edge the cell's value reads from. */
    alignment?: IAlignment;
    /** Put on the icon's root, alongside its own class. */
    className?: string;
    components?: Partial<ILockIconComponents>;
}

const LockIconRoot = (props: ILockIconProps) => {
    const theme = useTheme();
    const { alignment = 'left' } = props;
    const styles = useMemo(() => getLockIconStyles(theme, alignment), [theme, alignment]);
    const components = { ...LockIconComponents, ...props.components };

    return components.onRender({ className: css(styles.root, props.className), message: props.message });
};

/** What says a cell's value cannot be changed. */
export const LockIcon = Object.assign(LockIconRoot, {
    Icon: LockGlyph,
});
