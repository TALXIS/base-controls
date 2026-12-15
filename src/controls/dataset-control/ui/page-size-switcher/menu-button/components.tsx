import { IUiMenuButtonRenderProps, MenuButton } from "@ui";

/** The replaceable pieces of the page size menu button. */
export interface IMenuButtonComponents {
    /** The button; its one group holds the page sizes. */
    onRender: (props: IUiMenuButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IMenuButtonComponents}. */
export const MenuButtonComponents: IMenuButtonComponents = {
    onRender: props => <MenuButton {...props} />,
};
