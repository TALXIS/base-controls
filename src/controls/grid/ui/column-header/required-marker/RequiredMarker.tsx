import { useMemo } from "react";
import { css } from "@fluentui/react";
import { useTheme } from "@theme";
import { RequiredMarkerComponents, IRequiredMarkerComponents } from "./components";
import { getRequiredMarkerStyles } from "./styles";
import { MarkerText } from "./text";

export interface IRequiredMarkerProps {
    /** Whether the column asks for a value. Without one there is nothing to say. */
    isRequired?: boolean;
    className?: string;
    components?: Partial<IRequiredMarkerComponents>;
}

const RequiredMarkerRoot = (props: IRequiredMarkerProps) => {
    const components = { ...RequiredMarkerComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getRequiredMarkerStyles(theme), [theme]);

    if (!props.isRequired) {
        return null;
    }
    return components.onRender({ className: css(styles.requiredMarker, props.className) });
};

/** What says a column asks for a value. */
export const RequiredMarker = Object.assign(RequiredMarkerRoot, {
    Text: MarkerText,
});
