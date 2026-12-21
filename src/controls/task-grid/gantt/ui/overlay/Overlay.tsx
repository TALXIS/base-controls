import { useTheme } from "@theme";
import { useMemo } from "react";

import { OverlayComponents, IOverlayComponents } from "./components";
import { getOverlayStyles } from "./styles";

export interface IOverlayProps {
    components?: Partial<IOverlayComponents>;
}

/** A translucent cover that blocks the chart beneath it. */
export const Overlay = (props: IOverlayProps) => {
    const components = { ...OverlayComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getOverlayStyles(theme), [theme]);

    return components.onRender({ className: styles.root });
};
