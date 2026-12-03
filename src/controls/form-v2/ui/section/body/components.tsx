import { Card } from "@ui";

/** What a section's body is handed. */
export interface IFormV2UiSectionBodyRenderProps {
    className: string;
    /** The grid of cells, worked out from the box's width. */
    style: React.CSSProperties;
    /** The box the cells are measured against. */
    rootRef: React.RefObject<HTMLDivElement>;
    children?: React.ReactNode;
}

/** The replaceable pieces of a section's body. */
export interface IFormV2UiSectionBodyComponents {
    /** The card's body, laid out as the grid of cells. */
    onRender: (props: IFormV2UiSectionBodyRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IFormV2UiSectionBodyComponents}. */
export const FormV2UiSectionBodyComponents: IFormV2UiSectionBodyComponents = {
    onRender: props => <Card.Body className={props.className} components={{ onRender: bodyProps => <div {...bodyProps} style={props.style} ref={props.rootRef} /> }}>
        {props.children}
    </Card.Body>,
};
