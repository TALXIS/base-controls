import { useMemo } from "react";
import { HeaderButtonComponents, IHeaderButtonComponents } from "./components";
import { getHeaderButtonStyles } from "./styles";
import { CommandBarButton } from "./command-bar-button";

export interface IHeaderButtonProps {
    title?: string;
    children?: React.ReactNode;
    onOpenMenu: () => void;
    components?: Partial<IHeaderButtonComponents>;
}

const HeaderButtonRoot = (props: IHeaderButtonProps) => {
    const components = { ...HeaderButtonComponents, ...props.components };
    const styles = useMemo(() => getHeaderButtonStyles(), []);

    return components.onRender({ className: styles.columnHeaderButton, title: props.title, onOpenMenu: props.onOpenMenu, children: props.children });
};

/** What a column header opens its menu with: wrap it around the name and what stands beside it. */
export const HeaderButton = Object.assign(HeaderButtonRoot, {
    CommandBarButton,
});
