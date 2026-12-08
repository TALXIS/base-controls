import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const REGIONS = [
    { Value: 1, Label: 'Europe', Color: '#0078d4' },
    { Value: 2, Label: 'North America', Color: '#8764b8' },
    { Value: 3, Label: 'Asia Pacific', Color: '#038387' },
]

//what grouping and totals may offer for each column
const COLUMNS: IColumn[] = [
    { name: 'order', displayName: 'Order', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 110 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'region', displayName: 'Region', dataType: DataTypes.OptionSet, metadata: { OptionSet: REGIONS, CanBeGrouped: true }, visualSizeFactor: 140 },
    { name: 'quantity', displayName: 'Quantity', dataType: DataTypes.WholeNone, metadata: { SupportedAggregations: ['sum', 'avg'] }, visualSizeFactor: 100 },
    { name: 'revenue', displayName: 'Revenue', dataType: DataTypes.Currency, metadata: { SupportedAggregations: ['sum', 'avg', 'max', 'min'] }, visualSizeFactor: 130 },
]

const ORDERS = [
    { id: 'o1', order: 'SO-5501', customer: 'Lindqvist Hotels', region: 1, quantity: 40, revenue: 18400 },
    { id: 'o2', order: 'SO-5502', customer: 'Maple Ridge Clinics', region: 2, quantity: 12, revenue: 7300 },
    { id: 'o3', order: 'SO-5503', customer: 'Sakura Logistics', region: 3, quantity: 65, revenue: 26900 },
    { id: 'o4', order: 'SO-5504', customer: 'Brightwater Schools', region: 2, quantity: 30, revenue: 12100 },
    { id: 'o5', order: 'SO-5505', customer: 'Vltava Breweries', region: 1, quantity: 18, revenue: 9650 },
    { id: 'o6', order: 'SO-5506', customer: 'Harbour City Bank', region: 3, quantity: 22, revenue: 15800 },
    { id: 'o7', order: 'SO-5507', customer: 'Rhine Valley Wines', region: 1, quantity: 9, revenue: 4200 },
]

export interface ILoadOrdersParameters {
    isGrouped: boolean
    isTotalled: boolean
}

//grouping and totals are provider state, set before it loads
export const loadOrders = async (parameters: ILoadOrdersParameters): Promise<IDatasetControlStore> => {
    const provider = new MemoryDataProvider({
        dataSource: ORDERS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'order', LogicalName: 'order' },
    })
    if (parameters.isGrouped) {
        provider.grouping.addGroupBy({ columnName: 'region', alias: 'region_group' })
    }
    if (parameters.isTotalled) {
        provider.aggregation.addAggregation({ columnName: 'revenue', alias: 'revenue_sum', aggregationFunction: 'sum' })
    }
    return { provider }
}
