import { INotificationMessage } from "@core";
import { IUiCalloutRenderProps } from "../../slots";
import { BarGroup } from "./group";
import { MessageBar } from "./message-bar";
import { BarMessage } from "./message";
import { ToggleButton } from "./toggle-button";
import { BarList } from "./list";

/** A bar the notification bar draws. */
export interface INotificationMessageBarRenderProps {
    className: string;
    /** `single` for a lone message, `group` for the bar folding several, `child` for each one listed under it. */
    variant: 'single' | 'group' | 'child';
    /** The most severe level among its messages. */
    level: INotificationMessage['level'];
    /** The message, or the group's summary. */
    children: React.ReactNode;
    /** Drawn at the bar's end, such as the toggle of a group. */
    actions?: React.ReactNode;
    /** Shows a close button. */
    onDismiss?: () => void;
}

/** A message's text. */
export interface IBarMessageRenderProps {
    /** The message, as HTML. */
    html: string;
}

/** The chevron of a group; a click anywhere on the group toggles it. */
export interface IToggleButtonRenderProps {
    className: string;
    isUnfolded: boolean;
}

/** What holds a group's bar and its unfolded list. */
export interface IBarGroupRenderProps {
    className: string;
    /** What the unfolded list is drawn under. */
    rootRef: React.RefObject<HTMLDivElement>;
    children: React.ReactNode;
    /** Folds or unfolds the group; a click anywhere on its bar calls it. */
    onToggle: () => void;
}

/** The replaceable pieces of a notification bar. */
export interface INotificationMessageBarComponents {
    /** What several messages are drawn in, folded under one bar; defaults to `NotificationMessageBar.Group`. */
    onRenderGroup: (props: IBarGroupRenderProps) => JSX.Element | null;
    /** Every bar drawn: the single one, the grouped one and each message listed under it; defaults to `NotificationMessageBar.MessageBar`. */
    onRenderMessageBar: (props: INotificationMessageBarRenderProps) => JSX.Element | null;
    /** Defaults to `NotificationMessageBar.Message`. */
    onRenderMessage: (props: IBarMessageRenderProps) => JSX.Element | null;
    /** Defaults to `NotificationMessageBar.ToggleButton`. */
    onRenderToggleButton: (props: IToggleButtonRenderProps) => JSX.Element | null;
    /** The unfolded list of a group; its `children` are the bars; defaults to `NotificationMessageBar.List`. */
    onRenderList: (props: IUiCalloutRenderProps) => JSX.Element | null;
}

/** The defaults for {@link INotificationMessageBarComponents}. */
export const NotificationMessageBarComponents: INotificationMessageBarComponents = {
    onRenderGroup: props => <BarGroup {...props} />,
    onRenderMessageBar: props => <MessageBar {...props} />,
    onRenderMessage: props => <BarMessage {...props} />,
    onRenderToggleButton: props => <ToggleButton {...props} />,
    onRenderList: props => <BarList {...props} />,
};
