import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

export const quote = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Quote', dataType: DataTypes.SingleLineText },
        { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, metadata: { MinValue: 0 } },
        { name: 'discount', displayName: 'Discount (%)', dataType: DataTypes.WholeNone, metadata: { MinValue: 0, MaxValue: 100 } },
    ],
    data: {
        quoteid: '0c5d7b28-4e9a-4f13-8b62-d3a1e7f0c946',
        name: 'Office chairs for Tailspin Toys',
        amount: 18400,
        discount: 35,
    },
    metadata: { PrimaryIdAttribute: 'quoteid', PrimaryNameAttribute: 'name' },
})
