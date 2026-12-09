import { useMemo } from "react";
import { HeaderItems } from "../item";
import { getClassNames } from "@core";
import { HeaderEndComponents, IHeaderEndComponents } from "./components";
import { getHeaderEndStyles } from "./styles";

/** Props for the header's end region, as plain UI. */
export interface IHeaderEndProps {
    /** The parts drawn against the right. */
    children?: React.ReactNode;
    /** Added to its box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IHeaderEndComponents>;
}

/** The header's right region, taking the rest of the row with its content against the right edge. */
export const HeaderEnd = (props: IHeaderEndProps) => {
    const components = { ...HeaderEndComponents, ...props.components };
    const styles = useMemo(() => getHeaderEndStyles(), []);
    return components.onRender({ className: getClassNames([styles.datasetControlHeaderEnd, props.className]), children: <HeaderItems>{props.children}</HeaderItems> });
};
