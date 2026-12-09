import { useTheme } from '@theme';
import React, { Fragment, useEffect, useMemo } from 'react';
import { INotificationMessage } from '@core';
import { INotificationMessageBarComponents, NotificationMessageBarComponents } from "./components";
import { getNotificationMessageBarStyles } from './styles';
import { useLabels } from '@labels';
import { NOTIFICATION_MESSAGE_BAR_LABELS } from './labels';

export interface INotificationMessageBarProps {
	/** The messages to show; the bar is not drawn without any. */
	messages?: INotificationMessage[],
	components?: Partial<INotificationMessageBarComponents>;
}

const getLevel = (messages: INotificationMessage[]): INotificationMessage['level'] => {
	if (messages.some(message => message.level === 'ERROR')) return 'ERROR';
	if (messages.some(message => message.level === 'WARNING')) return 'WARNING';
	return messages.every(message => message.level === 'SUCCESS') ? 'SUCCESS' : 'INFO';
};

export const NotificationMessageBarRoot = (props: INotificationMessageBarProps) => {
	const theme = useTheme();
	const { messages = [] } = props;
	const components = { ...NotificationMessageBarComponents, ...props.components };
	const [isUnfolded, setIsUnfolded] = React.useState(false);
	const styles = useMemo(() => getNotificationMessageBarStyles(theme, isUnfolded), [theme, isUnfolded]);
	const groupedNotificationRef = React.useRef<HTMLDivElement>(null);
	const labels = useLabels(NOTIFICATION_MESSAGE_BAR_LABELS);
	const isGrouped = messages.length > 1;

	//a list left unfolded would open on its own the next time the bar groups
	useEffect(() => {
		if (!isGrouped) {
			setIsUnfolded(false);
		}
	}, [isGrouped]);

	if (messages.length === 0) return <></>;

	const renderBar = (message: INotificationMessage, variant: 'single' | 'child', className: string) => components.onRenderMessageBar({
		className,
		variant,
		level: message.level,
		onDismiss: message.onDismiss,
		children: components.onRenderMessage({ html: message.text }),
	});

	if (messages.length === 1) {
		return renderBar(messages[0], 'single', styles.notification);
	}

	return components.onRenderGroup({
		className: styles.groupedNotification,
		rootRef: groupedNotificationRef,
		onToggle: () => setIsUnfolded(!isUnfolded),
		children: <>
			{components.onRenderMessageBar({
				className: styles.groupNotification,
				variant: 'group',
				level: getLevel(messages),
				actions: components.onRenderToggleButton({ className: styles.chevronBtn, isUnfolded }),
				children: labels.get('notificationMessageBar.groupedNotificationsSummary', { count: messages.length }),
			})}
			{isUnfolded && components.onRenderList({
				className: styles.list,
				anchor: groupedNotificationRef,
				onDismiss: () => setIsUnfolded(false),
				children: messages.map((message, index) => <Fragment key={message.id ?? index}>
					{renderBar(message, 'child', index < messages.length - 1 ? `${styles.notification} ${styles.lastGroupedNotificationItem}` : styles.notification)}
				</Fragment>),
			})}
		</>,
	});
};
