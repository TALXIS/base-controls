import { IUiMenuButtonRenderProps, MenuButton } from "@ui";

/** What the page size switcher is handed. */
export type IDatasetControlUiPageSizeSwitcherRenderProps = IUiMenuButtonRenderProps;

/** The replaceable pieces of the page size switcher. */
export interface IDatasetControlUiPageSizeSwitcherComponents {
    /** The menu button; its one group holds the page sizes. */
    onRender: (props: IDatasetControlUiPageSizeSwitcherRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IDatasetControlUiPageSizeSwitcherComponents}. */
export const DatasetControlUiPageSizeSwitcherComponents: IDatasetControlUiPageSizeSwitcherComponents = {
    onRender: props => <MenuButton {...props} />,
};
