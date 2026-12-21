import { ReactNode, useMemo } from "react";
import { LayerComponents, ILayerComponents } from "./components";
import { getLayerStyles } from "./styles";

export interface ILayerProps {
    /** The markers. */
    children?: ReactNode;
    components?: Partial<ILayerComponents>;
}

/** A layer over the timeline, above the bars, that lets the pointer through. */
export const Layer = (props: ILayerProps) => {
    const components = { ...LayerComponents, ...props.components };
    const styles = useMemo(() => getLayerStyles(), []);

    return components.onRender({ className: styles.layer, children: props.children });
};
