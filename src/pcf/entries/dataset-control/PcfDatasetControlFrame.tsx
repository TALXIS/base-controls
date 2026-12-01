import React from 'react';
import { useLabels } from '@labels';
import { NotificationMessageBar } from '@ui';
import { PCF_DATASET_CONTROL_LABELS } from './labels';

/** What both binding entries hand their frame. */
export interface IPcfDatasetControlFrameProps {
    context: ComponentFramework.Context<any>;
    height?: string;
    /** Where the control keeps its state, such as the open view, for the next mount. */
    state?: ComponentFramework.Dictionary;
    /** Shows a message instead of the control while the form's record is not saved yet. */
    isUnsavedRecord?: boolean;
}

/** The frame props `renderFrame` reads from the PCF's context. */
export type PcfDatasetControlFrameContextPropName = 'context' | 'height';

/** Drawn in place of the control while the form's record is not saved yet. */
export const PcfDatasetControlUnsavedRecord = () => {
    const labels = useLabels(PCF_DATASET_CONTROL_LABELS);
    return <NotificationMessageBar messages={[{ level: 'INFO', text: labels.get('pcfDatasetControl.unsavedRecord') }]} />;
};
