import { Card } from "@ui";
import type { ISectionBodyRenderProps } from "../components";

/** A card body measured and laid out as the grid of cells. */
export const BodyBox = (props: ISectionBodyRenderProps) => <Card.Body className={props.className} components={{ onRender: bodyProps => <div {...bodyProps} style={props.style} ref={props.rootRef} /> }}>
    {props.children}
</Card.Body>;
