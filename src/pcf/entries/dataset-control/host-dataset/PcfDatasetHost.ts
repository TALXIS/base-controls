import type { ICommand } from '@talxis/client-libraries';
import type { IDatasetControl } from '@controls/dataset-control';

/** A host's own dataset control, which a host data-set PCF draws its body on. */
export interface IPcfDatasetHost {
    /** Opens the view `loadView` returned. */
    datasetControl: IDatasetControl;
    getRecordCommands: (recordIds: string[], commandButtonIds: string[]) => Promise<ICommand[]>;
}

/** The PCF context of a host that has its own dataset control. */
export interface IPcfDatasetHostContext {
    datasetHost?: IPcfDatasetHost;
}

/** The dataset control the host hands the PCF, or `undefined` where the PCF builds its own. */
export const getPcfDatasetHost = (context: ComponentFramework.Context<unknown>): IPcfDatasetHost | undefined => (context as ComponentFramework.Context<unknown> & IPcfDatasetHostContext).datasetHost;
