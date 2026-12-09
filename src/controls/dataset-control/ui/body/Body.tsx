import { useMemo } from "react";
import { getClassNames } from "@core";
import { BodyComponents, IBodyComponents } from "./components";
import { getBodyStyles } from "./styles";

/** Props for the body, as plain UI. */
export interface IBodyProps {
    /** What shows the records. */
    children?: React.ReactNode;
    /** Added to its box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IBodyComponents>;
}

/** What fills the height the header and footer leave, usually the grid. */
export const Body = (props: IBodyProps) => {
    const components = { ...BodyComponents, ...props.components };
    const styles = useMemo(() => getBodyStyles(), []);
    return components.onRender({ className: getClassNames([styles.datasetControlBody, props.className]), children: props.children });
};
