import type { ICommand } from '@talxis/client-libraries';
import type { IDatasetControl } from '@controls/dataset-control';

/** The dataset control of a host that has its own, such as the Portal. */
export interface IPcfBoundDatasetHost {
    /** Opens the view `loadView` returned. */
    datasetControl: IDatasetControl;
    getRecordCommands: (recordIds: string[], commandButtonIds: string[]) => Promise<ICommand[]>;
}

/** The PCF context of a host that has its own dataset control. */
export interface IPcfBoundDatasetHostContext {
    datasetHost?: IPcfBoundDatasetHost;
}

/** The host's own dataset control, or `undefined` in Power Apps. */
export const getPcfBoundDatasetHost = (context: ComponentFramework.Context<unknown>): IPcfBoundDatasetHost | undefined => (context as ComponentFramework.Context<unknown> & IPcfBoundDatasetHostContext).datasetHost;

/** What a bound PCF hands `onRenderControl`, in Power Apps and the Portal. */
export interface IPcfBoundDatasetRenderProps {
    getRecordCommands: IPcfBoundDatasetHost['getRecordCommands'];
}
