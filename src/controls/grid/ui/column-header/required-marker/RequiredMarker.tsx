import { useMemo } from "react";
import { css } from "@fluentui/react";
import { useTheme } from "@theme";
import { ColumnHeaderUiRequiredMarkerComponents, IColumnHeaderUiRequiredMarkerComponents } from "./components";
import { getColumnHeaderUiRequiredMarkerStyles } from "./styles";

export interface IColumnHeaderUiRequiredMarkerProps {
    /** Whether the column asks for a value. Without one there is nothing to say. */
    isRequired?: boolean;
    className?: string;
    components?: Partial<IColumnHeaderUiRequiredMarkerComponents>;
}

/** What says a column asks for a value. */
export const ColumnHeaderUiRequiredMarker = (props: IColumnHeaderUiRequiredMarkerProps) => {
    const components = { ...ColumnHeaderUiRequiredMarkerComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getColumnHeaderUiRequiredMarkerStyles(theme), [theme]);

    if (!props.isRequired) {
        return null;
    }
    return components.onRender({ className: css(styles.requiredMarker, props.className) });
};
