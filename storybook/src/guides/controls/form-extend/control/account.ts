import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText },
        { name: 'satisfaction', displayName: 'Satisfaction', dataType: DataTypes.WholeNone, metadata: { MinValue: 0, MaxValue: 5 } },
        { name: 'feedback', displayName: 'Last feedback', dataType: DataTypes.Multiple },
    ],
    data: {
        accountid: '6f1c2d8e-4a7b-4c3e-9d52-8b0e1f7a3c46',
        name: 'Wide World Importers',
        satisfaction: 4,
        feedback: 'Quick delivery, but the invoices arrive late.',
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
})
