import { DefaultButton, Icon, Link, PrimaryButton, Text } from "@fluentui/react";

/** The card's title. */
export interface INotificationCardTitleRenderProps {
    className: string;
    text: string;
    /** Whether a message follows, so the title leads it. */
    hasMessage: boolean;
}

/** The card's message. */
export interface INotificationCardMessageRenderProps {
    text: string;
}

/** One of what can be done about the notification. */
export interface INotificationCardActionRenderProps {
    className?: string;
    text: string;
    iconName?: string;
    /** The first of up to two actions. */
    isPrimary: boolean;
    /** Links once there are more than two actions. */
    appearance: 'button' | 'link';
    onExecute: () => void;
}

/** The replaceable pieces of a notification card. */
export interface INotificationCardComponents {
    /** The card; its `children` are the title, the message and the actions. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderTitle: (props: INotificationCardTitleRenderProps) => JSX.Element | null;
    onRenderMessage: (props: INotificationCardMessageRenderProps) => JSX.Element | null;
    /** The row of actions; its `children` are the actions. */
    onRenderActions: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderAction: (props: INotificationCardActionRenderProps) => JSX.Element | null;
}

/** The defaults for {@link INotificationCardComponents}. */
export const NotificationCardComponents: INotificationCardComponents = {
    onRender: props => <div {...props} />,
    onRenderTitle: props => <Text className={props.className} variant={props.hasMessage ? 'xLarge' : undefined}>{props.text}</Text>,
    onRenderMessage: props => <Text>{props.text}</Text>,
    onRenderActions: props => <div {...props} />,
    onRenderAction: props => {
        if (props.appearance === 'link') {
            return <Link className={props.className} onClick={props.onExecute}>{props.iconName && <Icon iconName={props.iconName} />}{props.text}</Link>;
        }
        const Button = props.isPrimary ? PrimaryButton : DefaultButton;
        return <Button className={props.className} text={props.text} iconProps={props.iconName ? { iconName: props.iconName } : undefined} onClick={props.onExecute} />;
    },
};
