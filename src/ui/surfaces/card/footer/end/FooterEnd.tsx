import { ReactNode, useMemo } from "react";
import { getClassNames } from "@core";
import { IFooterEndComponents, FooterEndComponents } from "./components";
import { getFooterEndStyles } from "./styles";

export interface IFooterEndProps {
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IFooterEndComponents>;
}

/** The footer's end, such as its buttons; it stays at the end when alone. */
export const FooterEnd = (props: IFooterEndProps) => {
    const components = { ...FooterEndComponents, ...props.components };
    const styles = useMemo(() => getFooterEndStyles(), []);
    return components.onRender({ className: getClassNames([styles.cardFooterEnd, props.className]), children: props.children });
};
