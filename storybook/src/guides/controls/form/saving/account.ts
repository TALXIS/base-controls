import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/client-libraries'
import type { IRecord } from '@talxis/client-libraries'

//stands in for your API, which refuses a credit limit over 50,000
const save = async (record: IRecord) => {
    await new Promise(resolve => setTimeout(resolve, 800))
    const fields = record.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name)
    if (Number(record.getValue('creditlimit')) > 50000) {
        return {
            recordId: record.getRecordId(),
            success: false,
            fields,
            errors: [{ fieldName: 'creditlimit', message: 'A credit limit over 50,000 needs approval from finance.' }],
        }
    }
    return { recordId: record.getRecordId(), success: true, fields }
}

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText },
        { name: 'creditlimit', displayName: 'Credit limit', dataType: DataTypes.Currency, metadata: { MinValue: 0 } },
        { name: 'description', displayName: 'Notes', dataType: DataTypes.Multiple },
    ],
    data: {
        accountid: '5b7e0c94-2f6a-4d1e-b83c-9e4a7d2f0c51',
        name: 'Northwind Traders',
        creditlimit: 25000,
        description: 'Pays on time. Orders peak before Christmas.',
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
    save,
})
