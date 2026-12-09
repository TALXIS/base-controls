import { CardRoot } from './card';
import { CardHeader } from './header';
import { CardTitle } from './title';
import { CardBody } from './body';
import { CardFooter } from './footer';

/** A box with the look of a form section, composed of `Card.Header`, `Card.Body` and `Card.Footer`. */
export const Card = Object.assign(CardRoot, {
    /** The row at the top; `Header.Start` and `Header.End` are its two sides. */
    Header: CardHeader,
    /** The card's title. */
    Title: CardTitle,
    /** The card's content. */
    Body: CardBody,
    /** The row at the bottom; `Footer.Start` and `Footer.End` are its two sides. */
    Footer: CardFooter,
});

/** The pieces of a card, attached to the card itself. */
export type ICardParts = Omit<typeof Card, keyof typeof CardRoot>;
