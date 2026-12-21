import React from 'react'
import { createAggregationModule, createGroupingModule, createRowSelectionModule } from '@talxis/base-controls'
import { IAggregationMetadata, IDataProvider, IGroupByMetadata } from '@talxis/base-controls/data'
import type { IFeature, IFeatureSwitches } from './features'

export const PIPELINE_REVIEW: { [feature: string]: IFeature } = {
    rowSelection: ({ switches }) => ({
        modules: [createRowSelectionModule({ mode: switches.rowSelection || 'multiple' })],
    }),
    //Pipeline review opens with the stage groups expanded
    grouping: ({ switches }) => ({ modules: [createGroupingModule({ defaultExpandedLevel: switches.groupByStage ? 0 : -1 })] }),
    aggregation: () => ({ modules: [createAggregationModule()] }),
}

const STAGE_GROUP: IGroupByMetadata = { alias: 'stage_group', columnName: 'stage' }

const STAGE_TOTALS: IAggregationMetadata[] = [
    { alias: 'value_sum', columnName: 'value', aggregationFunction: 'sum' },
    { alias: 'probability_avg', columnName: 'probability', aggregationFunction: 'avg' },
]

/** Resets the groups and totals when their switches change, to stage groups for groupByStage. */
export const useStageGrouping = (provider: IDataProvider, switches: IFeatureSwitches) => {
    const isByStage = !!switches.groupByStage && !!switches.grouping
    React.useEffect(() => {
        const groupBys = provider.grouping.getGroupBys()
        const aggregations = provider.aggregation.getAggregations()
        if (!groupBys.length && !aggregations.length && !isByStage) {
            return
        }
        //clear() would leave an ungrouped column read-only
        groupBys.forEach(groupBy => provider.grouping.removeGroupBy(groupBy.alias))
        aggregations.forEach(aggregation => provider.aggregation.removeAggregation(aggregation.alias))
        if (isByStage) {
            provider.grouping.addGroupBy(STAGE_GROUP)
        }
        if (isByStage && switches.aggregation) {
            STAGE_TOTALS.forEach(total => provider.aggregation.addAggregation(total))
        }
        provider.refresh()
    }, [switches.grouping, switches.aggregation, isByStage])
}
