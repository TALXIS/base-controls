import { useMemo } from "react";
import { getClassNames } from "@core";
import { FooterEndComponents, IFooterEndComponents } from "./components";
import { getFooterEndStyles } from "./styles";

/** Props for the footer's end region, as plain UI. */
export interface IFooterEndProps {
    /** The parts drawn against the right. */
    children?: React.ReactNode;
    /** Added to its box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IFooterEndComponents>;
}

/** The footer's right region, taking the rest of the row with its content against the right edge. */
export const FooterEnd = (props: IFooterEndProps) => {
    const components = { ...FooterEndComponents, ...props.components };
    const styles = useMemo(() => getFooterEndStyles(), []);
    return components.onRender({ className: getClassNames([styles.datasetControlFooterEnd, props.className]), children: props.children });
};
