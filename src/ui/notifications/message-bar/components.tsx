import { IconButton, MessageBar, MessageBarType } from "@fluentui/react";
import { INotificationMessage } from "@core";
import { IUiCalloutRenderProps, toCalloutTarget } from "../../slots";
import { Callout } from "../../surfaces";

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
export interface INotificationMessageBarMessageRenderProps {
    /** The message, as HTML. */
    html: string;
}

/** The chevron of a group; a click anywhere on the group toggles it. */
export interface INotificationMessageBarToggleRenderProps {
    className: string;
    isUnfolded: boolean;
}

/** What holds a group's bar and its unfolded list. */
export interface INotificationMessageBarGroupRenderProps {
    className: string;
    /** What the unfolded list is drawn under. */
    rootRef: React.RefObject<HTMLDivElement>;
    children: React.ReactNode;
    /** Folds or unfolds the group; a click anywhere on its bar calls it. */
    onToggle: () => void;
}

/** The replaceable pieces of a notification bar. */
export interface INotificationMessageBarComponents {
    /** What several messages are drawn in, folded under one bar. */
    onRenderGroup: (props: INotificationMessageBarGroupRenderProps) => JSX.Element | null;
    /** Every bar drawn: the single one, the grouped one and each message listed under it. */
    onRenderMessageBar: (props: INotificationMessageBarRenderProps) => JSX.Element | null;
    onRenderMessage: (props: INotificationMessageBarMessageRenderProps) => JSX.Element | null;
    onRenderToggleButton: (props: INotificationMessageBarToggleRenderProps) => JSX.Element | null;
    /** The unfolded list of a group; its `children` are the bars. */
    onRenderList: (props: IUiCalloutRenderProps) => JSX.Element | null;
}

const MESSAGE_BAR_TYPES: Record<INotificationMessage['level'], MessageBarType> = {
    ERROR: MessageBarType.error,
    WARNING: MessageBarType.warning,
    SUCCESS: MessageBarType.success,
    INFO: MessageBarType.info,
};

/** The defaults for {@link INotificationMessageBarComponents}. */
export const NotificationMessageBarComponents: INotificationMessageBarComponents = {
    //the unfolded list is a portal, so its clicks reach this element only through React
    onRenderGroup: props => <div ref={props.rootRef} className={props.className} onClick={event => props.rootRef.current?.contains(event.target as Node) && props.onToggle()}>{props.children}</div>,
    onRenderMessageBar: props => <MessageBar className={props.className} messageBarType={MESSAGE_BAR_TYPES[props.level]} actions={props.actions as JSX.Element | undefined} onDismiss={props.onDismiss}>{props.children}</MessageBar>,
    onRenderMessage: props => <div dangerouslySetInnerHTML={{ __html: props.html }} />,
    onRenderToggleButton: props => <IconButton className={props.className} iconProps={{ iconName: 'ChevronDown' }} />,
    onRenderList: props => {
        const anchor = props.anchor;
        const width = 'current' in anchor ? anchor.current?.offsetWidth : undefined;
        return <Callout className={props.className} target={toCalloutTarget(anchor)} calloutWidth={width} isBeakVisible={false} gapSpace={0} onDismiss={props.onDismiss}>{props.children}</Callout>;
    },
};
