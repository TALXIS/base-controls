import { useMemo } from "react";
import { getClassNames } from "@core";
import { HeaderContainerComponents, IHeaderContainerComponents } from "./components";
import { getHeaderContainerStyles } from "./styles";

export interface IHeaderContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    components?: Partial<IHeaderContainerComponents>;
}

/** The element a column header's content is drawn in. */
export const HeaderContainer = (props: IHeaderContainerProps) => {
    const { className, components: _, ...divProps } = props;
    const components = { ...HeaderContainerComponents, ...props.components };
    const styles = useMemo(() => getHeaderContainerStyles(), []);

    return components.onRender({ ...divProps, className: getClassNames([styles.columnHeaderContainer, className]) });
};
