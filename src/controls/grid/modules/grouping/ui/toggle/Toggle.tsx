import { useTheme } from "@theme";
import { useMemo } from "react";

import { ToggleComponents, IToggleComponents } from "./components";
import { getClassNames } from "@core";
import { getToggleStyles, GROUPING_TOGGLE_CLASS } from "./styles";
import { ToggleButton } from "./button";

export interface IToggleProps {
    isExpanded: boolean;
    /** Accessible name and tooltip while the row is closed. */
    expandText?: string;
    /** Accessible name and tooltip while the row is open. */
    collapseText?: string;
    onToggle: () => void;
    components?: Partial<IToggleComponents>;
}

const ToggleRoot = (props: IToggleProps) => {
    const components = { ...ToggleComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getToggleStyles(theme), [theme]);

    return components.onRender({
        className: getClassNames([GROUPING_TOGGLE_CLASS, styles.container]),
        children: components.onRenderButton({
            className: styles.button,
            isExpanded: props.isExpanded,
            text: props.isExpanded ? props.collapseText : props.expandText,
            onToggle: props.onToggle,
        }),
    });
};

/** The chevron that opens and closes one group. */
export const Toggle = Object.assign(ToggleRoot, {
    Button: ToggleButton,
});
