import { useMemo } from "react";
import { Card, ICardComponents } from "@ui";
import { getSectionStyles } from "./styles";
import { SectionBody } from "./body";

export interface ISectionProps {
    /** Hides the section with CSS; what is inside stays mounted. */
    hidden?: boolean;
    /** Its header, body and footer. */
    children?: React.ReactNode;
    /** Replacements for the card's slots. */
    components?: Partial<ICardComponents>;
}

const SectionRoot = (props: ISectionProps) => {
    const styles = useMemo(() => getSectionStyles(!!props.hidden), [props.hidden]);
    return <Card.Root className={styles.section} components={props.components}>{props.children}</Card.Root>;
};

/** A section's box: a card that can be hidden. */
export const Section = Object.assign(SectionRoot, {
    /** A section's cells laid out by its width, with the `Box` its slot draws. */
    Body: SectionBody,
});
