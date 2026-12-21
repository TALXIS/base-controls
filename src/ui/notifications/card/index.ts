import type * as NotificationCardNamespace from './namespace';

export * as NotificationCard from './namespace';
/** The pieces the notification card's slots draw, attached to the card itself. */
export type INotificationCardParts = Omit<typeof NotificationCardNamespace, 'Root'>;
/** A notification read in full, with its parts. */
export type INotificationCardNamespace = typeof NotificationCardNamespace;
export type { INotificationCardProps, INotificationCardAction } from './NotificationCard';
export type { INotificationCardComponents } from './components';
