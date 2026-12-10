import { useMemo } from "react";
import { HeaderContainerComponents, IHeaderContainerComponents } from "./components";
import { getHeaderContainerStyles } from "./styles";
import { ContainerButton } from "./button";

export interface IHeaderContainerProps {
    title?: string;
    children?: React.ReactNode;
    onOpenMenu: () => void;
    components?: Partial<IHeaderContainerComponents>;
}

const HeaderContainerRoot = (props: IHeaderContainerProps) => {
    const components = { ...HeaderContainerComponents, ...props.components };
    const styles = useMemo(() => getHeaderContainerStyles(), []);

    return components.onRender({ className: styles.columnHeaderContainer, title: props.title, onOpenMenu: props.onOpenMenu, children: props.children });
};

/** What a column header is drawn in: wrap it around the name and what stands beside it. */
export const HeaderContainer = Object.assign(HeaderContainerRoot, {
    Button: ContainerButton,
});
