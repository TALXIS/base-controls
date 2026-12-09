import type { ComponentProps } from "react";
import { Card } from "@ui";
import { useFormSection } from "../../context";

/** Props for `FormV2.Section.Header.End`. */
export interface IHeaderEndProps extends ComponentProps<typeof Card.Header.End> { }

/** The end of the section's header, such as its buttons. */
export const HeaderEnd = (props: IHeaderEndProps) => {
    //called only to throw outside a section
    useFormSection();
    return <Card.Header.End {...props} />;
};
