import { ContainerButton } from "./button";

/** What a column header's box is handed. */
export interface IHeaderContainerRenderProps {
    className: string;
    title?: string;
    children?: React.ReactNode;
    onOpenMenu: () => void;
}

/** The replaceable pieces of what a column header is drawn in. */
export interface IHeaderContainerComponents {
    /** What opens the menu; defaults to `Grid.Ui.ColumnHeader.Container.Button`. */
    onRender: (props: IHeaderContainerRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IHeaderContainerComponents}. */
export const HeaderContainerComponents: IHeaderContainerComponents = {
    onRender: props => <ContainerButton {...props} />,
};
