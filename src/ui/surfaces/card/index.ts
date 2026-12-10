import type * as CardNamespace from './namespace';

export * as Card from './namespace';
/** The pieces of a card, attached to the card itself. */
export type ICardParts = Omit<typeof CardNamespace, 'Root'>;
export type { ICardProps, ICardComponents } from './card';
export type { ICardHeaderProps, ICardHeaderComponents, ICardHeaderPartsComponents } from './header';
export type { ICardTitleProps, ICardTitleComponents } from './title';
export type { ICardBodyProps, ICardBodyComponents } from './body';
export type { ICardFooterProps, ICardFooterComponents } from './footer';
