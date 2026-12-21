import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

export const CARD = 1
export const INVOICE = 2

const PAYMENT_METHODS = [
    { Value: CARD, Label: 'Card', Color: '#0078d4' },
    { Value: INVOICE, Label: 'Invoice', Color: '#8764b8' },
]

const YES_NO = [
    { Value: 0, Label: 'No', Color: '#605e5c' },
    { Value: 1, Label: 'Yes', Color: '#107c10' },
]

export const order = createMemoryRecord({
    columns: [
        { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText },
        { name: 'paymentmethod', displayName: 'Payment', dataType: DataTypes.OptionSet, metadata: { OptionSet: PAYMENT_METHODS } },
        { name: 'ponumber', displayName: 'Purchase order', dataType: DataTypes.SingleLineText },
        { name: 'deliverelsewhere', displayName: 'Deliver elsewhere', dataType: DataTypes.TwoOptions, metadata: { OptionSet: YES_NO } },
        { name: 'deliverystreet', displayName: 'Street', dataType: DataTypes.SingleLineText },
        { name: 'deliverycity', displayName: 'City', dataType: DataTypes.SingleLineText },
    ],
    data: {
        orderid: '3f6b1d2e-8c47-4a95-b1e0-7d2c4f9a6e13',
        customer: 'Contoso Pharmaceuticals',
        paymentmethod: CARD,
        ponumber: null,
        deliverelsewhere: false,
        deliverystreet: null,
        deliverycity: null,
    },
    metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'customer' },
})
