import { ReactNode, useMemo } from "react";
import { getClassNames } from "@core";
import { IHeaderEndComponents, HeaderEndComponents } from "./components";
import { getHeaderEndStyles } from "./styles";

export interface IHeaderEndProps {
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IHeaderEndComponents>;
}

/** The header's end, such as its buttons; it stays at the end when alone. */
export const HeaderEnd = (props: IHeaderEndProps) => {
    const components = { ...HeaderEndComponents, ...props.components };
    const styles = useMemo(() => getHeaderEndStyles(), []);
    return components.onRender({ className: getClassNames([styles.cardHeaderEnd, props.className]), children: props.children });
};
