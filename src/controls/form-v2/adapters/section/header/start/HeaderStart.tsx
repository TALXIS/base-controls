import type { ComponentProps } from "react";
import { Card } from "@ui";
import { useFormSection } from "../../context";

/** Props for `FormV2.Section.Header.Start`. */
export interface IHeaderStartProps extends ComponentProps<typeof Card.Header.Start> { }

/** The start of the section's header, holding its title. */
export const HeaderStart = (props: IHeaderStartProps) => {
    //called only to throw outside a section
    useFormSection();
    return <Card.Header.Start {...props} />;
};
