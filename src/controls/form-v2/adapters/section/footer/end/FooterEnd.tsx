import type { ComponentProps } from "react";
import { Card } from "@ui";
import { useFormSection } from "../../context";

/** Props for `FormV2.Section.Footer.End`. */
export interface IFooterEndProps extends ComponentProps<typeof Card.Footer.End> { }

/** The end of the section's footer, such as its buttons. */
export const FooterEnd = (props: IFooterEndProps) => {
    //called only to throw outside a section
    useFormSection();
    return <Card.Footer.End {...props} />;
};
