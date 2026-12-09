import { Card, ICardFooterProps } from "@ui";

const FooterRoot = (props: ICardFooterProps) => <Card.Footer {...props} />;

/** The band at the bottom of a tooltip, below a divider. */
export const Footer = Object.assign(FooterRoot, {
    /** The start, such as a status or a hint. */
    Start: Card.Footer.Start,
    /** The end, such as its buttons. */
    End: Card.Footer.End,
});
