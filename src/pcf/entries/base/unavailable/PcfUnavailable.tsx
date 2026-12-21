import { useLabels } from '@labels';
import { INotificationMessageBarComponents, NotificationMessageBar } from '@ui';
import { PCF_REACT_ENTRY_LABELS } from '../labels';

export interface IPcfUnavailableProps {
    /** Handed to the `NotificationMessageBar` that draws the message. */
    components?: Partial<INotificationMessageBarComponents>;
}

/** Tells the user why the PCF shows nothing, in place of its content. */
export const PcfUnavailable = (props: IPcfUnavailableProps) => {
    const labels = useLabels(PCF_REACT_ENTRY_LABELS);
    return <NotificationMessageBar.Root messages={[{ level: 'INFO', text: labels.get('pcfReactEntry.unavailable') }]} components={props.components} />;
};
