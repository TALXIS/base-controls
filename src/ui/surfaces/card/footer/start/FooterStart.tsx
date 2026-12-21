import { ReactNode, useMemo } from "react";
import { getClassNames } from "@core";
import { IFooterStartComponents, FooterStartComponents } from "./components";
import { getFooterStartStyles } from "./styles";

export interface IFooterStartProps {
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IFooterStartComponents>;
}

/** The footer's start, such as a status or a hint. */
export const FooterStart = (props: IFooterStartProps) => {
    const components = { ...FooterStartComponents, ...props.components };
    const styles = useMemo(() => getFooterStartStyles(), []);
    return components.onRender({ className: getClassNames([styles.cardFooterStart, props.className]), children: props.children });
};
