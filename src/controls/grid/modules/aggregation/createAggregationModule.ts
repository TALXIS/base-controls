import { PinnedRowModule } from "ag-grid-community";
import { IGridModule } from "../../interfaces";
import { IGridAggregationComponents } from "./components";
import { GridAggregation } from "./GridAggregation";

export interface IAggregationModuleParameters {
    /** Whether a column's menu offers the totals. */
    enableUserAggregation?: boolean;
    /** Whether a row pinned under the rest shows the totals. */
    enableTotalRow?: boolean;
    /** Overrides for the parts of what this module draws, by piece. */
    components?: IGridAggregationComponents;
}

export interface IAggregationModule extends IGridModule<'aggregation'> { }

/** Builds the module that shows totals in a row pinned under the rest. */
export const createAggregationModule = (parameters?: IAggregationModuleParameters): IAggregationModule => ({
    name: 'aggregation',
    agGridModules: [PinnedRowModule],
    onLoad: grid => new GridAggregation({ grid, components: parameters?.components ?? {}, enableUserAggregation: parameters?.enableUserAggregation, enableTotalRow: parameters?.enableTotalRow }),
    onDestroy: aggregation => aggregation.destroy(),
});
