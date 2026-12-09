import { IUiMenuButtonRenderProps, MenuButton } from "@ui";

/** What the page size switcher is handed. */
export type IPageSizeSwitcherRenderProps = IUiMenuButtonRenderProps;

/** The replaceable pieces of the page size switcher. */
export interface IPageSizeSwitcherComponents {
    /** The menu button; its one group holds the page sizes. */
    onRender: (props: IPageSizeSwitcherRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IPageSizeSwitcherComponents}. */
export const PageSizeSwitcherComponents: IPageSizeSwitcherComponents = {
    onRender: props => <MenuButton {...props} />,
};
