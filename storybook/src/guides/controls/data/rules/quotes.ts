import { DataTypes, IColumn, IRecord, MemoryDataProvider } from '@talxis/frontend/data'

const LOCKED = { IsValidForUpdate: false }

const COLUMNS: IColumn[] = [
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 120, metadata: LOCKED },
    { name: 'listprice', displayName: 'List price', dataType: DataTypes.Currency, visualSizeFactor: 100, metadata: LOCKED },
    { name: 'discount', displayName: 'Discount (%)', dataType: DataTypes.WholeNone, visualSizeFactor: 110 },
    { name: 'total', displayName: 'Total', dataType: DataTypes.Currency, visualSizeFactor: 100, metadata: LOCKED },
    { name: 'reason', displayName: 'Reason', dataType: DataTypes.SingleLineText, visualSizeFactor: 160 },
    { name: 'owner', displayName: 'Salesperson', dataType: DataTypes.SingleLineText, visualSizeFactor: 120, metadata: LOCKED },
]

const QUOTES = [
    { quoteid: 'q1', customer: 'Contoso', listprice: 12000, discount: 5, reason: null, owner: 'Anna Novak' },
    { quoteid: 'q2', customer: 'Fabrikam', listprice: 8400, discount: 10, reason: null, owner: 'Ben Carter' },
    { quoteid: 'q3', customer: 'Northwind', listprice: 21500, discount: 20, reason: 'Two-year contract', owner: 'Anna Novak' },
    { quoteid: 'q4', customer: 'Litware', listprice: 4900, discount: 0, reason: null, owner: 'Eva Svobodová' },
]

const getDiscount = (quote: IRecord) => Number(quote.getValue('discount'))

//written once, for every control that shows a quote
const addRules = (quote: IRecord) => {
    const { expressions } = quote
    expressions.setValueExpression('total', () => Number(quote.getValue('listprice')) * (1 - getDiscount(quote) / 100))
    expressions.setValidationExpression('discount', () => ({ error: getDiscount(quote) > 40, errorMessage: 'No quote goes over 40%.' }))
    expressions.setValidationExpression('reason', () => ({ error: getDiscount(quote) > 15 && !quote.getValue('reason'), errorMessage: 'Over 15% needs a reason.' }))
}

export const loadQuotes = async () => {
    const provider = new MemoryDataProvider({
        dataSource: QUOTES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'quoteid', PrimaryNameAttribute: 'customer', LogicalName: 'quote' },
    })
    provider.addEventListener('onRecordLoaded', addRules)
    provider.setSelectedRecordIds(['q2'])
    return { provider }
}
