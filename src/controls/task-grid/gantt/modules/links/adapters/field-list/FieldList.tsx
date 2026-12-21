import { ReactNode } from "react";
import { IFieldListComponents, Field } from "@ui";
import { useLinkTooltip } from "../surface/context";

export interface IFieldListProps {
    children?: ReactNode;
    components?: Partial<IFieldListComponents>;
}

/** The link's fields, one under another. */
export const FieldList = (props: IFieldListProps) => {
    //called only to throw outside the tooltip
    useLinkTooltip();
    return <Field.List components={props.components}>{props.children}</Field.List>;
};
