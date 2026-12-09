import { useMemo } from "react";
import { ColumnHeaderUiContainerComponents, IColumnHeaderUiContainerComponents } from "./components";
import { getColumnHeaderUiContainerStyles } from "./styles";

export interface IColumnHeaderUiContainerProps {
    title?: string;
    children?: React.ReactNode;
    onOpenMenu: () => void;
    components?: Partial<IColumnHeaderUiContainerComponents>;
}

/** What a column header is drawn in: wrap it around the name and what stands beside it. */
export const ColumnHeaderUiContainer = (props: IColumnHeaderUiContainerProps) => {
    const components = { ...ColumnHeaderUiContainerComponents, ...props.components };
    const styles = useMemo(() => getColumnHeaderUiContainerStyles(), []);

    return components.onRender({ className: styles.columnHeaderContainer, title: props.title, onOpenMenu: props.onOpenMenu, children: props.children });
};
