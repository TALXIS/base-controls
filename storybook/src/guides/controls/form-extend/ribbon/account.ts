import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

const INDUSTRIES = [
    { Value: 1, Label: 'Consulting', Color: '#0078d4' },
    { Value: 2, Label: 'Manufacturing', Color: '#8764b8' },
    { Value: 3, Label: 'Retail', Color: '#038387' },
]

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText },
        { name: 'industrycode', displayName: 'Industry', dataType: DataTypes.OptionSet, metadata: { OptionSet: INDUSTRIES } },
        { name: 'telephone1', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
        { name: 'websiteurl', displayName: 'Website', dataType: DataTypes.SingleLineUrl },
    ],
    data: {
        accountid: '1d9f3b6a-8c2e-4e5f-a7b1-0c6d4e8f2a93',
        name: 'Adventure Works',
        industrycode: 3,
        telephone1: '+44 20 7946 0321',
        websiteurl: 'https://adventure-works.example',
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
    save: async record => {
        await new Promise(resolve => setTimeout(resolve, 600))
        const fields = record.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name)
        return { recordId: record.getRecordId(), success: true, fields }
    },
})
