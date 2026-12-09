import { NotificationCardRoot } from './NotificationCard';
import { CardTitle } from './title';
import { CardMessage } from './message';
import { CardAction } from './action';

/** A notification read in full: its title, its message and what can be done about it. */
export const NotificationCard = Object.assign(NotificationCardRoot, {
    /** The card's title. */
    Title: CardTitle,
    /** The card's message. */
    Message: CardMessage,
    /** One of what can be done about the notification. */
    Action: CardAction,
});

/** The pieces the notification card's slots draw, attached to the card itself. */
export type INotificationCardParts = Omit<typeof NotificationCard, keyof typeof NotificationCardRoot>;

/** A notification read in full, with its parts. */
export type INotificationCardNamespace = typeof NotificationCard;
