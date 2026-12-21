export interface IInvoice {
    id: string
    customer: string
    currency: string
    symbol: string
    precision: number
    amount: number | null
}

export const INVOICES: IInvoice[] = [
    { id: 'INV-3101', customer: 'Alpine Coffee GmbH', currency: 'EUR', symbol: '€', precision: 2, amount: 12400 },
    { id: 'INV-3102', customer: 'Thames Tea Rooms', currency: 'GBP', symbol: '£', precision: 2, amount: 8950.5 },
    { id: 'INV-3103', customer: 'Kyoto Roastery', currency: 'JPY', symbol: '¥', precision: 0, amount: 1250000 },
]
