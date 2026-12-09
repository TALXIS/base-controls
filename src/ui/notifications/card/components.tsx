import { CardTitle } from "./title";
import { CardMessage } from "./message";
import { CardAction } from "./action";

/** The card's title. */
export interface ICardTitleRenderProps {
    className: string;
    text: string;
    /** Whether a message follows, so the title leads it. */
    hasMessage: boolean;
}

/** The card's message. */
export interface ICardMessageRenderProps {
    text: string;
}

/** One of what can be done about the notification. */
export interface ICardActionRenderProps {
    className?: string;
    text: string;
    iconName?: string;
    /** The first of up to two actions. */
    isPrimary: boolean;
    /** LinksNamespace once there are more than two actions. */
    appearance: 'button' | 'link';
    onExecute: () => void;
}

/** The replaceable pieces of a notification card. */
export interface INotificationCardComponents {
    /** The card; its `children` are the title, the message and the actions. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `NotificationCard.Title`. */
    onRenderTitle: (props: ICardTitleRenderProps) => JSX.Element | null;
    /** Defaults to `NotificationCard.Message`. */
    onRenderMessage: (props: ICardMessageRenderProps) => JSX.Element | null;
    /** The row of actions; its `children` are the actions. */
    onRenderActions: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `NotificationCard.Action`. */
    onRenderAction: (props: ICardActionRenderProps) => JSX.Element | null;
}

/** The defaults for {@link INotificationCardComponents}. */
export const NotificationCardComponents: INotificationCardComponents = {
    onRender: props => <div {...props} />,
    onRenderTitle: props => <CardTitle {...props} />,
    onRenderMessage: props => <CardMessage {...props} />,
    onRenderActions: props => <div {...props} />,
    onRenderAction: props => <CardAction {...props} />,
};
