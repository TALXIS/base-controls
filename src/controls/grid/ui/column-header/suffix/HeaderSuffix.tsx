import { useMemo } from "react";
import { HeaderSuffixComponents, IHeaderSuffixComponents } from "./components";
import { getHeaderSuffixStyles } from "./styles";

export interface IHeaderSuffixProps {
    children?: React.ReactNode;
    components?: Partial<IHeaderSuffixComponents>;
}

/** What a column header draws after the name. */
export const HeaderSuffix = (props: IHeaderSuffixProps) => {
    const { children } = props;
    const components = { ...HeaderSuffixComponents, ...props.components };
    const styles = useMemo(() => getHeaderSuffixStyles(), []);

    return components.onRender({
        className: styles.suffixContainer,
        children: children,
    });
};
