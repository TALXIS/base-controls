import { IUiMenuButtonRenderProps, MenuButton } from "@ui";

/** What the view switcher is handed. */
export type IViewSwitcherRenderProps = IUiMenuButtonRenderProps;

/** The replaceable pieces of the view switcher. */
export interface IViewSwitcherComponents {
    /** The menu button; its `groups` are the views, then the commands. */
    onRender: (props: IViewSwitcherRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IViewSwitcherComponents}. */
export const ViewSwitcherComponents: IViewSwitcherComponents = {
    onRender: props => <MenuButton {...props} />,
};
