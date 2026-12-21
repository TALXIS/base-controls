import { useTheme } from "@theme";
import { useMemo } from "react";

import { getClassNames } from "@core";
import { FooterComponents, IFooterComponents } from "./components";
import { getFooterStyles } from "./styles";
import { FooterStart } from "./start";
import { FooterEnd } from "./end";

/** Props for the footer, as plain UI. */
export interface IFooterProps {
    /** The start and end regions. */
    children?: React.ReactNode;
    /** Added to its box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IFooterComponents>;
}

const FooterRoot = (props: IFooterProps) => {
    const components = { ...FooterComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getFooterStyles(theme), [theme]);
    return components.onRender({ className: getClassNames([styles.datasetControlFooter, props.className]), children: props.children });
};

/** The row below the records, holding the paging and the record count. */
export const Footer = Object.assign(FooterRoot, {
    /** The footer's left region. */
    Start: FooterStart,
    /** The footer's right region. */
    End: FooterEnd,
});
