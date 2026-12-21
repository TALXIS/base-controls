import { Card, ICardHeaderProps } from "@ui";
import { useFormSection } from "../context";
import { HeaderStart } from "./start";
import { HeaderEnd } from "./end";

/** Props for `FormV2.Section.Header`. */
export interface ISectionHeaderProps extends ICardHeaderProps { }

const SectionHeaderRoot = (props: ISectionHeaderProps) => {
    //called only to throw outside a section
    useFormSection();
    return <Card.Header {...props} />;
};

/** The section's header row; holds `Header.Start` and `Header.End`. */
export const SectionHeader = Object.assign(SectionHeaderRoot, {
    /** The start of the header, holding the title. */
    Start: HeaderStart,
    /** The end of the header, such as for buttons. */
    End: HeaderEnd,
});
