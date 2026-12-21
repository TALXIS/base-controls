import { useForm } from '../root/context';
import type { INotificationMessage } from '@core';
import { useValidationSummary } from '../root';
import { NotificationsComponents, INotificationsComponents } from './components';

/** Props for `Form.Notifications`. */
export interface INotificationsProps {
	messages?: INotificationMessage[];
	components?: Partial<INotificationsComponents>;
}

/** The messages passed in, then the record's validation messages. */
export const Notifications = (props: INotificationsProps) => {
	const form = useForm();
	const record = form.getRecord();
	const { messages = [], components: componentsProp } = props;
	const validationSummary = useValidationSummary();
	const components = { ...NotificationsComponents, ...componentsProp };

	const getValidationNotifications = () => {
		return validationSummary.map((validation) => {
			if (!validation.fieldName) {
				return {
					text: validation.errorMessage ?? '',
					level: validation.error ? 'ERROR' as const : 'WARNING' as const,
				};
			}

			const field = record.getFields().find((field) => field.getColumn().name === validation.fieldName);
			const displayName = field?.getColumn().displayName ?? validation.fieldName;

			return {
				text: `<strong>${displayName}</strong>: ${validation.errorMessage}`,
				level: validation.error ? 'ERROR' as const : 'WARNING' as const,
			};
		});
	};

	const validationNotifications = getValidationNotifications();

	const mergedMessages = [...messages, ...validationNotifications ?? []];

	return components.onRender({ messages: mergedMessages });
};
