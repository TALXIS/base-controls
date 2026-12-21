import { ReactNode } from "react";
import { IFieldListComponents, Field } from "@ui";
import { useMapRecord } from "../../root/context";

/** Props for `Map.Popup.FieldList`. */
export interface IFieldListProps {
    children?: ReactNode;
    components?: Partial<IFieldListComponents>;
}

/** The record's fields, one under another. */
export const FieldList = (props: IFieldListProps) => {
    //called only to throw outside a pin
    useMapRecord();
    return <Field.List components={props.components}>{props.children}</Field.List>;
};
