import { createAggregationModule, createGroupingModule, createRowSelectionModule } from '@talxis/base-controls'
import { IAggregationMetadata, IDataProvider, IGroupByMetadata } from '@talxis/client-libraries'
import type { IFeature, IFeatureSwitches } from './features'

export const PIPELINE_REVIEW: { [feature: string]: IFeature } = {
    rowSelection: ({ switches }) => ({
        modules: [createRowSelectionModule({ mode: switches.rowSelection || 'multiple' })],
    }),
    grouping: () => ({ modules: [createGroupingModule()] }),
    aggregation: () => ({ modules: [createAggregationModule()] }),
}

const STAGE_GROUP: IGroupByMetadata = { alias: 'stage_group', columnName: 'stage' }

const STAGE_TOTALS: IAggregationMetadata[] = [
    { alias: 'value_sum', columnName: 'value', aggregationFunction: 'sum' },
    { alias: 'probability_avg', columnName: 'probability', aggregationFunction: 'avg' },
]

/** Groups the deals by stage with totals for the Pipeline review preset, and clears what the user grouped or totalled when the features change. */
export const useStageGrouping = (provider: IDataProvider, switches: IFeatureSwitches) => {
    const isReviewed = !!switches.groupByStage
    React.useEffect(() => {
        const groupBys = provider.grouping.getGroupBys()
        const aggregations = provider.aggregation.getAggregations()
        if (!groupBys.length && !aggregations.length && !isReviewed) {
            return
        }
        //clear() would leave an ungrouped column read-only
        groupBys.forEach(groupBy => provider.grouping.removeGroupBy(groupBy.alias))
        aggregations.forEach(aggregation => provider.aggregation.removeAggregation(aggregation.alias))
        if (isReviewed) {
            provider.grouping.addGroupBy(STAGE_GROUP)
            STAGE_TOTALS.forEach(total => provider.aggregation.addAggregation(total))
        }
        provider.refresh()
    }, [switches.grouping, switches.aggregation, isReviewed])
}
