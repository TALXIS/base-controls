import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

const PAYMENT_TERMS = [
    { Value: 1, Label: 'Net 15', Color: '#107c10' },
    { Value: 2, Label: 'Net 30', Color: '#0078d4' },
    { Value: 3, Label: 'Net 60', Color: '#ca5010' },
]

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
        { name: 'websiteurl', displayName: 'Website', dataType: DataTypes.SingleLineUrl },
        { name: 'contactname', displayName: 'Contact', dataType: DataTypes.SingleLineText },
        { name: 'emailaddress1', displayName: 'Email', dataType: DataTypes.SingleLineEmail },
        { name: 'paymentterms', displayName: 'Payment terms', dataType: DataTypes.OptionSet, metadata: { OptionSet: PAYMENT_TERMS } },
        { name: 'creditlimit', displayName: 'Credit limit', dataType: DataTypes.Currency, metadata: { MinValue: 0 } },
    ],
    data: {
        accountid: '2b8e5f1a-9c3d-4e70-a6b4-1f0d7c9e2a35',
        name: 'Proseware, Inc.',
        websiteurl: 'https://proseware.example',
        contactname: 'Lena Fischer',
        emailaddress1: 'purchasing@proseware.example',
        paymentterms: 2,
        creditlimit: 20000,
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
})
