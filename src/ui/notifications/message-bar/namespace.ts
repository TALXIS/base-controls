import { NotificationMessageBarRoot } from './NotificationMessageBar';
import { BarGroup } from './group';
import { MessageBar } from './message-bar';
import { BarMessage } from './message';
import { ToggleButton } from './toggle-button';
import { BarList } from './list';

/** The messages as one bar, or folded under one bar when there are several. */
export const NotificationMessageBar = Object.assign(NotificationMessageBarRoot, {
    /** What several messages are drawn in, folded under one bar. */
    Group: BarGroup,
    /** Every bar drawn: the single one, the grouped one and each one listed. */
    MessageBar,
    /** A message's text. */
    Message: BarMessage,
    /** The chevron of a group. */
    ToggleButton,
    /** The unfolded list of a group. */
    List: BarList,
});

/** The pieces the notification bar's slots draw, attached to the bar itself. */
export type INotificationMessageBarParts = Omit<typeof NotificationMessageBar, keyof typeof NotificationMessageBarRoot>;

/** The messages as one bar, or folded under one bar when there are several, with its parts. */
export type INotificationMessageBarNamespace = typeof NotificationMessageBar;
