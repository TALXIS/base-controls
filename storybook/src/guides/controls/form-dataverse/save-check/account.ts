import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
        { name: 'websiteurl', displayName: 'Website', dataType: DataTypes.SingleLineUrl },
        { name: 'telephone1', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
    ],
    data: {
        accountid: '4d6a1e3b-7f2c-4b98-8e05-c3a9f1d7b264',
        name: 'Fabrikam, Inc.',
        websiteurl: 'http://fabrikam.example',
        telephone1: '+1 206 555 0147',
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
    save: async record => {
        await new Promise(resolve => setTimeout(resolve, 600))
        const fields = record.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name)
        return { recordId: record.getRecordId(), success: true, fields }
    },
})
