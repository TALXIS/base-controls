import { TabBox } from "./box";

/** What a tab's box is handed. */
export interface ITabRenderProps {
    className: string;
    /** The grid of columns, worked out from the box's width. */
    style: React.CSSProperties;
    /** The box the columns are measured against. */
    rootRef: React.RefObject<HTMLDivElement>;
    name: string;
    children?: React.ReactNode;
}

/** The replaceable pieces of a tab. */
export interface ITabComponents {
    /** The tab's box, laying its columns out in a grid; defaults to `FormV2.Ui.Tab.Box`. */
    onRender: (props: ITabRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ITabComponents}. */
export const TabComponents: ITabComponents = {
    onRender: props => <TabBox {...props} />,
};
