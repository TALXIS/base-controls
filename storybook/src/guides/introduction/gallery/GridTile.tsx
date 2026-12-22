import dayjs from 'dayjs'
import { createAggregationModule, createEditingModule, createFilteringModule, createSortingModule, DatasetControl, Grid, IDatasetControlViewDefinition, IDatasetControlViewsStore, IGrid } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, IColumn, IDataProvider, MemoryDataProvider, Operators, Type } from '@talxis/frontend/data'

const WON = 4

const day = (offset: number) => dayjs().add(offset, 'day').format('YYYY-MM-DD')

const DEALS = [
    { dealid: 'd1', name: 'CRM rollout', account: 'Contoso', stage: 1, value: 24000, probability: 20, closedate: day(12), owner: 'Anna Novak' },
    { dealid: 'd2', name: 'Support renewal', account: 'Fabrikam', stage: 2, value: 21500, probability: 45, closedate: day(-4), owner: 'Ben Carter' },
    { dealid: 'd3', name: 'Data migration', account: 'Northwind Traders', stage: 3, value: 9000, probability: 70, closedate: day(3), owner: 'Chloé Martin' },
    { dealid: 'd4', name: 'Licence upgrade', account: 'Adventure Works', stage: 4, value: 26500, probability: 100, closedate: day(-9), owner: 'David Kim' },
    { dealid: 'd5', name: 'Onboarding package', account: 'Litware', stage: 3, value: 14000, probability: 60, closedate: day(-1), owner: 'Anna Novak' },
    { dealid: 'd6', name: 'Warehouse scanners', account: 'Tailspin Toys', stage: 2, value: 31500, probability: 45, closedate: day(18), owner: 'Ben Carter' },
    { dealid: 'd7', name: 'Field service app', account: 'Woodgrove Bank', stage: 1, value: 19000, probability: 25, closedate: day(27), owner: 'Chloé Martin' },
    { dealid: 'd8', name: 'Reporting suite', account: 'Proseware', stage: 4, value: 12500, probability: 100, closedate: day(-15), owner: 'David Kim' },
    { dealid: 'd9', name: 'Customer portal', account: 'Alpine Ski House', stage: 3, value: 28000, probability: 65, closedate: day(9), owner: 'Anna Novak' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'account', displayName: 'Account', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0f6cbd' },
        { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
        { Value: 4, Label: 'Won', Color: '#107c10' },
    ] } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 130, metadata: { Precision: 0 }, aggregation: { aggregationFunction: 'sum' } },
    { name: 'probability', displayName: 'Probability (%)', dataType: DataTypes.WholeNone, visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'closedate', displayName: 'Close date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 140, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
]

const createDealsProvider = () => {
    const provider = new MemoryDataProvider({
        dataSource: DEALS,
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal', QuickFindColumns: ['name', 'account', 'owner'] },
    })
    provider.hooks.availableColumns.add(columns => columns.push(...COLUMNS))
    return provider
}

const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    const operator = { open: Operators.DoesNotEqual, won: Operators.Equal }[viewId]
    provider.setFiltering(operator ? { filterOperator: Type.And.Value, conditions: [{ attributeName: 'stage', conditionOperator: operator.Value, value: String(WON) }] } : null)
    return { columns: COLUMNS }
}

const loadDeals = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createDealsProvider(),
    getViews: async () => [{ id: 'all', name: 'All deals', default: true }, { id: 'open', name: 'Open deals' }, { id: 'won', name: 'Won deals' }],
    getView,
})

const GRID_MODULES = [createEditingModule({ enableAutoSave: true }), createSortingModule(), createFilteringModule(), createAggregationModule()]

const markLateDeals = (grid: IGrid) => {
    const { palette } = grid.fluentTheme
    grid.cells.hooks.theme.add((builder, { record, columnName, row, value }) => {
        if (row !== 'record') {
            return
        }
        if (columnName === 'closedate' && value && Number(record.getValue('stage')) !== WON && dayjs(value as string).isBefore(dayjs(), 'day')) {
            builder.tint(palette.red, 'strong')
        }
        if (columnName === 'value' && Number(value) > 25000) {
            builder.tint(palette.green)
        }
    })
}

export const GridTile = () => <DatasetControl.Root onLoad={loadDeals} height='530px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={markLateDeals} modules={GRID_MODULES} />
    </DatasetControl.Body>
</DatasetControl.Root>
