import { ReactNode } from "react";
import { IFieldListComponents, Field } from "@ui";
import { useTaskTooltip } from "../surface/context";

export interface IFieldListProps {
    children?: ReactNode;
    components?: Partial<IFieldListComponents>;
}

/** The task's fields, one under another. */
export const FieldList = (props: IFieldListProps) => {
    //called only to throw outside the tooltip
    useTaskTooltip();
    return <Field.List components={props.components}>{props.children}</Field.List>;
};
