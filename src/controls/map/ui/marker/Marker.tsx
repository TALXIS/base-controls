import { useMemo } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { IMarkerComponents, MarkerComponents } from "./components";
import { getMarkerStyles } from "./styles";
import { MarkerPin } from "./pin";

export interface IMarkerProps {
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IMarkerComponents>;
}

const MarkerRoot = (props: IMarkerProps) => {
    const components = { ...MarkerComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getMarkerStyles(theme), [theme]);

    return components.onRender({
        className: getClassNames([styles.container, props.className]),
        children: components.onRenderPin({
            children: components.onRenderDot({ className: styles.dot }),
        }),
    });
};

/** One pin, a teardrop whose tip is at the bottom centre of its box. */
export const Marker = Object.assign(MarkerRoot, {
    /** The teardrop of the pin, in a colour. */
    Pin: MarkerPin,
});
