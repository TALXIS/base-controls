import { ITheme, mergeStyleSets } from '@fluentui/react';

export const getNotificationMessageBarStyles = (theme: ITheme, isUnfolded: boolean) => {
	return mergeStyleSets({
		notification: {
			flexDirection: 'row',
			selectors: {
				'.ms-MessageBar-actions': { margin: 0 },
			},
		},
		groupNotification: {
			flexDirection: 'row',
			selectors: {
				'.ms-MessageBar-actions': { margin: 0 },
				'.ms-MessageBar-innerText': { fontWeight: 600 },
			},
		},
		groupedNotification: {
			cursor: 'pointer',
		},
		list: {
			cursor: 'default',
		},
		lastGroupedNotificationItem: {
			borderBottom: `1px solid ${theme.semanticColors.menuDivider}`
		},
		chevronBtn: {
			backgroundColor: 'transparent !important',
			selectors: {
				'.ms-Button-icon': {
					fontSize: 14,
					transition: 'transform 0.2s ease-in-out',
					transform: isUnfolded ? 'rotate(180deg)' : 'rotate(0deg)',
					color: theme.semanticColors.infoIcon,
				},
			},
		},
	});
};
