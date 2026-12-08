import { ServiceRegistry } from "@core";
import { RowGroupingModule, TreeDataModule } from "ag-grid-enterprise";
import { IGridModule } from "../../interfaces";
import { IGridGroupingComponents } from "./components";
import { GridGrouping } from "./GridGrouping";
import { IGridGroupingServiceMap } from "./interfaces";

export interface IGroupingModuleParameters {
    /** Overrides for the parts of what this module draws, by piece. */
    components?: IGridGroupingComponents;
    /** Whether a column's menu offers grouping. */
    enableUserGrouping?: boolean;
    /** How many levels open themselves. */
    defaultExpandedLevel?: number;
    /** Whether a grouped column is pinned to the left. */
    pinGroupedColumns?: boolean;
    /** How many groups a selection may load before it is refused; no limit when unset. */
    maxSelectionGroupLoads?: number;
}

export interface IGroupingModule extends IGridModule<'grouping'> { }

/** Builds the module that groups the rows by a column. */
export const createGroupingModule = (parameters: IGroupingModuleParameters = {}): IGroupingModule => ({
    name: 'grouping',
    agGridModules: [RowGroupingModule, TreeDataModule],
    onLoad: ({ services: gridServices }) => {
        const services = new ServiceRegistry<IGridGroupingServiceMap>();
        services.provide('gridServices', gridServices);
        services.provide('components', parameters.components ?? {});
        return new GridGrouping({ services, settings: parameters });
    },
    onDestroy: grouping => grouping.destroy(),
});
