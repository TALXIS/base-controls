import { useMemo } from "react";
import { HeaderItems } from "../item";
import { getClassNames } from "@core";
import { HeaderStartComponents, IHeaderStartComponents } from "./components";
import { getHeaderStartStyles } from "./styles";

/** Props for the header's start region, as plain UI. */
export interface IHeaderStartProps {
    /** The parts drawn against the left. */
    children?: React.ReactNode;
    /** Added to its box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IHeaderStartComponents>;
}

/** The header's left region, sized to what it holds. */
export const HeaderStart = (props: IHeaderStartProps) => {
    const components = { ...HeaderStartComponents, ...props.components };
    const styles = useMemo(() => getHeaderStartStyles(), []);
    return components.onRender({ className: getClassNames([styles.datasetControlHeaderStart, props.className]), children: <HeaderItems>{props.children}</HeaderItems> });
};
