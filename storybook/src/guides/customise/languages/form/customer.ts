import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/client-libraries'

export const customer = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Název', dataType: DataTypes.SingleLineText },
        { name: 'telephone', displayName: 'Telefon', dataType: DataTypes.SingleLinePhone, metadata: { RequiredLevel: 2 } },
        { name: 'creditlimit', displayName: 'Úvěrový limit', dataType: DataTypes.Currency },
        { name: 'customersince', displayName: 'Zákazníkem od', dataType: DataTypes.DateAndTimeDateOnly },
        { name: 'ordertime', displayName: 'Další závoz', dataType: DataTypes.DateAndTimeDateAndTime },
        { name: 'isactive', displayName: 'Aktivní', dataType: DataTypes.TwoOptions },
    ],
    data: {
        customerid: '7c1d2e94-3b5a-4f60-8d2e-1a9b0c4d5e6f',
        name: 'Kavárna Slavia s.r.o.',
        telephone: null,
        creditlimit: 125000,
        customersince: '2019-04-01',
        ordertime: '2026-12-09T07:30:00',
        isactive: true,
    },
    metadata: { PrimaryIdAttribute: 'customerid', PrimaryNameAttribute: 'name' },
})

customer.expressions.setCurrencySymbolExpression('creditlimit', () => 'Kč')
