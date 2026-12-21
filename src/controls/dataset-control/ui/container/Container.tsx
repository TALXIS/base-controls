import { useMemo } from "react";
import { getClassNames } from "@core";
import { ContainerComponents, IContainerComponents } from "./components";
import { getContainerStyles } from "./styles";

/** Props for the control's outer box, as plain UI. */
export interface IContainerProps {
    /** The skeleton, the error or the parts. */
    children?: React.ReactNode;
    /** `'100%'` fills the parent; the content's height when left out. */
    height?: string;
    /** Added to the box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IContainerComponents>;
}

/** The control's box, stacking the header, body and footer. */
export const Container = (props: IContainerProps) => {
    const components = { ...ContainerComponents, ...props.components };
    const styles = useMemo(() => getContainerStyles(props.height), [props.height]);
    return components.onRender({ className: getClassNames([styles.datasetControlContainer, props.className]), children: props.children });
};
