import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText },
        { name: 'telephone1', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
        { name: 'emailaddress1', displayName: 'Email', dataType: DataTypes.SingleLineEmail },
        { name: 'creditlimit', displayName: 'Credit limit', dataType: DataTypes.Currency },
        { name: 'customersince', displayName: 'Customer since', dataType: DataTypes.DateAndTimeDateOnly },
        { name: 'description', displayName: 'About', dataType: DataTypes.Multiple },
    ],
    data: {
        accountid: '3f2b8c1e-5d4a-4e7b-9c61-2a8f0d7e4b15',
        name: 'Contoso Ltd.',
        telephone1: '+420 222 512 300',
        emailaddress1: 'office@contoso.example',
        creditlimit: 40000,
        customersince: '2019-04-01',
        description: 'Makes office furniture and sells it through dealers in Central Europe.',
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
})
