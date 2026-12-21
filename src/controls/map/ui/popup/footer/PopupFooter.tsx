import { Card, ICardFooterProps } from "@ui";

const PopupFooterRoot = (props: ICardFooterProps) => <Card.Footer {...props} />;

/** The band at the bottom of a popup, below a divider. */
export const PopupFooter = Object.assign(PopupFooterRoot, {
    /** The start, such as a status or a hint. */
    Start: Card.Footer.Start,
    /** The end, such as its buttons. */
    End: Card.Footer.End,
});
