import { BodyBox } from "./box";

/** What a section's body is handed. */
export interface ISectionBodyRenderProps {
    className: string;
    /** The grid of cells, worked out from the box's width. */
    style: React.CSSProperties;
    /** The box the cells are measured against. */
    rootRef: React.RefObject<HTMLDivElement>;
    children?: React.ReactNode;
}

/** The replaceable pieces of a section's body. */
export interface ISectionBodyComponents {
    /** The card's body, laid out as the grid of cells; defaults to `FormV2.Ui.Section.Body.Box`. */
    onRender: (props: ISectionBodyRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ISectionBodyComponents}. */
export const SectionBodyComponents: ISectionBodyComponents = {
    onRender: props => <BodyBox {...props} />,
};
