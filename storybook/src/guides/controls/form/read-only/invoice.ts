import dayjs from 'dayjs'
import { createMemoryRecord } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior } from '@talxis/frontend/data'

const PAYMENT_TERMS = [
    { Value: 1, Label: 'Net 15', Color: '#107c10' },
    { Value: 2, Label: 'Net 30', Color: '#0078d4' },
    { Value: 3, Label: 'Net 60', Color: '#ca5010' },
]

export const invoice = createMemoryRecord({
    columns: [
        { name: 'invoicenumber', displayName: 'Invoice no.', dataType: DataTypes.SingleLineText },
        { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText },
        { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency },
        { name: 'paymentterms', displayName: 'Payment terms', dataType: DataTypes.OptionSet, metadata: { OptionSet: PAYMENT_TERMS } },
        { name: 'duedate', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    ],
    data: {
        invoiceid: 'e2c4a9f1-6b3d-4a87-9f05-1d8b7c3e2a64',
        invoicenumber: 'INV-2026-0412',
        customer: 'Tailspin Toys',
        amount: 12480,
        paymentterms: 2,
        duedate: dayjs().add(30, 'day').format('YYYY-MM-DD'),
    },
    metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'invoicenumber' },
})
