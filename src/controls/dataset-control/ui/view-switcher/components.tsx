import { IUiMenuButtonRenderProps, MenuButton } from "@ui";

/** What the view switcher is handed. */
export type IDatasetControlUiViewSwitcherRenderProps = IUiMenuButtonRenderProps;

/** The replaceable pieces of the view switcher. */
export interface IDatasetControlUiViewSwitcherComponents {
    /** The menu button; its `groups` are the views, then the commands. */
    onRender: (props: IDatasetControlUiViewSwitcherRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IDatasetControlUiViewSwitcherComponents}. */
export const DatasetControlUiViewSwitcherComponents: IDatasetControlUiViewSwitcherComponents = {
    onRender: props => <MenuButton {...props} />,
};
