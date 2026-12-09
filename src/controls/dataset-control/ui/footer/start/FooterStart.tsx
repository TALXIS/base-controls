import { useMemo } from "react";
import { getClassNames } from "@core";
import { FooterStartComponents, IFooterStartComponents } from "./components";
import { getFooterStartStyles } from "./styles";

/** Props for the footer's start region, as plain UI. */
export interface IFooterStartProps {
    /** The parts drawn against the left. */
    children?: React.ReactNode;
    /** Added to its box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IFooterStartComponents>;
}

/** The footer's left region, sized to what it holds. */
export const FooterStart = (props: IFooterStartProps) => {
    const components = { ...FooterStartComponents, ...props.components };
    const styles = useMemo(() => getFooterStartStyles(), []);
    return components.onRender({ className: getClassNames([styles.datasetControlFooterStart, props.className]), children: props.children });
};
