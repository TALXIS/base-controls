import { useMemo } from "react";
import { getClassNames, IAlignment } from "@core";
import { HeaderPrefixComponents, IHeaderPrefixComponents } from "./components";
import { getHeaderPrefixStyles } from "./styles";

export interface IHeaderPrefixProps {
    /** Which edge the column reads from. */
    alignment?: IAlignment;
    /** Put on the container, alongside its own class. */
    className?: string;
    children?: React.ReactNode;
    components?: Partial<IHeaderPrefixComponents>;
}

/** What a column header draws before what names it. */
export const HeaderPrefix = (props: IHeaderPrefixProps) => {
    const { alignment = 'left' } = props;
    const components = { ...HeaderPrefixComponents, ...props.components };
    const styles = useMemo(() => getHeaderPrefixStyles(alignment), [alignment]);

    return components.onRender({ className: getClassNames([styles.prefix, props.className]), children: props.children });
};
