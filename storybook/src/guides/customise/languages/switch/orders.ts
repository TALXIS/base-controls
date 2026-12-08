import { IDatasetControlViewsStore } from '@talxis/base-controls'
import { DataTypes, IColumn, IFormatting, MemoryDataProvider, Operators, Type } from '@talxis/base-controls/data'
import { ILanguage } from './languages'

const ORDERS = [
    { orderid: 'o1', number: 'ORD-3101', customer: 'Café Lumière', status: 3, orderdate: '2026-11-03', total: 1249.5 },
    { orderid: 'o2', number: 'ORD-3102', customer: 'Kavárna Slavia', status: 3, orderdate: '2026-11-09', total: 864 },
    { orderid: 'o3', number: 'ORD-3103', customer: 'Bistro Wawel', status: 2, orderdate: '2026-11-21', total: 2310.75 },
    { orderid: 'o4', number: 'ORD-3104', customer: 'Gerbeaud Budapest', status: 2, orderdate: '2026-11-27', total: 3480 },
    { orderid: 'o5', number: 'ORD-3105', customer: 'Fika Södermalm', status: 1, orderdate: '2026-12-01', total: 512.4 },
    { orderid: 'o6', number: 'ORD-3106', customer: 'The Bakehouse', status: 1, orderdate: '2026-12-02', total: 1975 },
    { orderid: 'o7', number: 'ORD-3107', customer: 'Caffè Nero Bologna', status: 1, orderdate: '2026-12-03', total: 742.2 },
]

const getColumns = (language: ILanguage): IColumn[] => [
    { name: 'number', displayName: language.words.order, dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 120 },
    { name: 'customer', displayName: language.words.customer, dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    {
        name: 'status', displayName: language.words.status, dataType: DataTypes.OptionSet, visualSizeFactor: 120,
        metadata: { OptionSet: ['#0f6cbd', '#ca5010', '#107c10'].map((Color, index) => ({ Value: index + 1, Label: language.words.statuses[index], Color })) },
    },
    { name: 'orderdate', displayName: language.words.date, dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
    { name: 'total', displayName: language.words.total, dataType: DataTypes.Currency, visualSizeFactor: 120 },
]

export const loadOrders = async (language: ILanguage, formatting: IFormatting): Promise<IDatasetControlViewsStore> => {
    const columns = getColumns(language)
    const provider = new MemoryDataProvider({
        dataSource: ORDERS,
        columns,
        metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'number', LogicalName: 'order', QuickFindColumns: ['number', 'customer'] },
        pageSize: 5,
        formatting,
    })
    //prices are in euros whatever the language
    provider.addEventListener('onRecordLoaded', record => record.expressions.setCurrencySymbolExpression('total', () => '€'))
    return {
        provider,
        getViews: async () => [{ id: 'all', name: language.words.allOrders }, { id: 'open', name: language.words.notDelivered }],
        getView: async (viewId, viewProvider) => {
            if (viewId === 'open') {
                viewProvider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.DoesNotEqual.Value, value: '3' }] })
            }
            return { columns }
        },
    }
}
