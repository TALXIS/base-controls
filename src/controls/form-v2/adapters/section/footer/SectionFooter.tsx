import { Card, ICardFooterProps } from "@ui";
import { useFormSection } from "../context";
import { FooterStart } from "./start";
import { FooterEnd } from "./end";

/** Props for `FormV2.Section.Footer`. */
export interface ISectionFooterProps extends ICardFooterProps { }

const SectionFooterRoot = (props: ISectionFooterProps) => {
    //called only to throw outside a section
    useFormSection();
    return <Card.Footer {...props} />;
};

/** The section's bottom band; holds `Footer.Start` and `Footer.End`. */
export const SectionFooter = Object.assign(SectionFooterRoot, {
    /** The start of the footer. */
    Start: FooterStart,
    /** The end of the footer, such as for buttons. */
    End: FooterEnd,
});
