import { CommandBarButton } from "./command-bar-button";

/** What a column header's menu button is handed. */
export interface IHeaderButtonRenderProps {
    className: string;
    title?: string;
    children?: React.ReactNode;
    onOpenMenu: () => void;
}

/** The replaceable pieces of the button a column header opens its menu with. */
export interface IHeaderButtonComponents {
    /** Defaults to `Grid.Ui.ColumnHeader.Button.CommandBarButton`. */
    onRender: (props: IHeaderButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IHeaderButtonComponents}. */
export const HeaderButtonComponents: IHeaderButtonComponents = {
    onRender: props => <CommandBarButton {...props} />,
};
