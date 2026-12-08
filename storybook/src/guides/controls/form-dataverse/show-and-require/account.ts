import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

const YES_NO = [
    { Value: 0, Label: 'No', Color: '#605e5c' },
    { Value: 1, Label: 'Yes', Color: '#d13438' },
]

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
        { name: 'telephone1', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
        { name: 'websiteurl', displayName: 'Website', dataType: DataTypes.SingleLineUrl },
        { name: 'creditonhold', displayName: 'Credit on hold', dataType: DataTypes.TwoOptions, metadata: { OptionSet: YES_NO } },
        { name: 'description', displayName: 'Reason', dataType: DataTypes.Multiple },
    ],
    data: {
        accountid: '9c2a7e14-5f3b-4d08-b6e1-3a7f9d0c5e28',
        name: 'Litware, Inc.',
        telephone1: '+1 425 555 0182',
        websiteurl: 'https://litware.example',
        creditonhold: true,
        description: null,
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
})
