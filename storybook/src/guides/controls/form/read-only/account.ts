import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/client-libraries'

const PAYMENT_TERMS = [
    { Value: 1, Label: 'Net 15', Color: '#107c10' },
    { Value: 2, Label: 'Net 30', Color: '#0078d4' },
    { Value: 3, Label: 'Net 60', Color: '#ca5010' },
]

export const account = createMemoryRecord({
    columns: [
        { name: 'accountnumber', displayName: 'Account no.', dataType: DataTypes.SingleLineText },
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText },
        { name: 'creditlimit', displayName: 'Credit limit', dataType: DataTypes.Currency },
        { name: 'paymentterms', displayName: 'Payment terms', dataType: DataTypes.OptionSet, metadata: { OptionSet: PAYMENT_TERMS } },
        { name: 'customersince', displayName: 'Customer since', dataType: DataTypes.DateAndTimeDateOnly },
    ],
    data: {
        accountid: 'e2c4a9f1-6b3d-4a87-9f05-1d8b7c3e2a64',
        accountnumber: 'ACC-01042',
        name: 'Tailspin Toys',
        creditlimit: 15000,
        paymentterms: 2,
        customersince: '2021-09-15',
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
})
