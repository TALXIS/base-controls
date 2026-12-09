import { ReactNode, useMemo } from "react";
import { getClassNames } from "@core";
import { IHeaderStartComponents, HeaderStartComponents } from "./components";
import { getHeaderStartStyles } from "./styles";

export interface IHeaderStartProps {
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IHeaderStartComponents>;
}

/** The header's start, taking the width the end leaves; it holds the title. */
export const HeaderStart = (props: IHeaderStartProps) => {
    const components = { ...HeaderStartComponents, ...props.components };
    const styles = useMemo(() => getHeaderStartStyles(), []);
    return components.onRender({ className: getClassNames([styles.cardHeaderStart, props.className]), children: props.children });
};
