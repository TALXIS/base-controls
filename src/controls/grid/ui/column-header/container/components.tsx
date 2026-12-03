import { CommandBarButton } from "@fluentui/react";

/** What a column header's box is handed. */
export interface IColumnHeaderUiContainerRenderProps {
    className: string;
    title?: string;
    children?: React.ReactNode;
    onOpenMenu: () => void;
}

/** The replaceable pieces of what a column header is drawn in. */
export interface IColumnHeaderUiContainerComponents {
    /** What the header is drawn in, and what opens its menu. */
    onRender: (props: IColumnHeaderUiContainerRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IColumnHeaderUiContainerComponents}. */
export const ColumnHeaderUiContainerComponents: IColumnHeaderUiContainerComponents = {
    onRender: props => <CommandBarButton
        className={props.className}
        title={props.title}
        onClick={() => props.onOpenMenu()}
        //AG Grid cancels the click that follows a touch
        onTouchEnd={() => props.onOpenMenu()}>
        {props.children}
    </CommandBarButton>,
};
