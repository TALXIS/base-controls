import type * as NotificationMessageBarNamespace from './namespace';

export * as NotificationMessageBar from './namespace';
/** The pieces the notification bar's slots draw, attached to the bar itself. */
export type INotificationMessageBarParts = Omit<typeof NotificationMessageBarNamespace, 'Root'>;
/** The messages as one bar, or folded under one bar when there are several, with its parts. */
export type INotificationMessageBarNamespace = typeof NotificationMessageBarNamespace;
export type { INotificationMessageBarProps } from './NotificationMessageBar';
export type { INotificationMessageBarComponents, INotificationMessageBarRenderProps } from './components';
export * from './labels';
