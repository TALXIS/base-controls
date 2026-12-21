import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'
import type { IRecord } from '@talxis/base-controls/data'

//stands in for your API
const save = async (record: IRecord) => {
    await new Promise(resolve => setTimeout(resolve, 700))
    const fields = record.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name)
    const email = String(record.getValue('emailaddress1') ?? '')
    if (email.endsWith('@example.com')) {
        return {
            recordId: record.getRecordId(),
            success: false,
            fields,
            errors: [{ fieldName: 'emailaddress1', message: 'Addresses at example.com bounce: ask for a work address.' }],
        }
    }
    return { recordId: record.getRecordId(), success: true, fields }
}

export const contact = createMemoryRecord({
    columns: [
        { name: 'fullname', displayName: 'Full name', dataType: DataTypes.SingleLineText },
        { name: 'jobtitle', displayName: 'Job title', dataType: DataTypes.SingleLineText },
        { name: 'emailaddress1', displayName: 'Email', dataType: DataTypes.SingleLineEmail },
        { name: 'description', displayName: 'Notes', dataType: DataTypes.Multiple },
    ],
    data: {
        contactid: '7a3e9f02-6b1d-4c58-a2e4-0f9b8d1c3e75',
        fullname: 'Petra Novotná',
        jobtitle: 'Head of purchasing',
        emailaddress1: 'petra.novotna@fabrikam.example',
        description: 'Prefers a call before nine.',
    },
    metadata: { PrimaryIdAttribute: 'contactid', PrimaryNameAttribute: 'fullname' },
    save,
})
