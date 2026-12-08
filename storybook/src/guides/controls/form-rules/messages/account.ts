import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

const YES_NO = [
    { Value: 0, Label: 'No', Color: '#605e5c' },
    { Value: 1, Label: 'Yes', Color: '#d13438' },
]

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
        { name: 'creditlimit', displayName: 'Credit limit', dataType: DataTypes.Currency, metadata: { MinValue: 0 } },
        { name: 'openbalance', displayName: 'Unpaid invoices', dataType: DataTypes.Currency },
        { name: 'creditonhold', displayName: 'Credit on hold', dataType: DataTypes.TwoOptions, metadata: { OptionSet: YES_NO } },
    ],
    data: {
        accountid: '2b8f4c61-9d3e-4a70-8e15-c6a0b7d3f924',
        name: 'Alpine Ski House',
        creditlimit: 30000,
        openbalance: 34500,
        creditonhold: false,
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
})
