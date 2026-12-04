import dayjs from 'dayjs'

export interface IInvoice {
    number: string
    due: Date
    supplier: string
    lines: { text: string; amount: number }[]
}

const wait = (milliseconds: number) => new Promise(resolve => setTimeout(resolve, milliseconds))

//stands in for the finance system
export const financeService = {
    fetchInvoice: async (): Promise<IInvoice> => {
        await wait(600)
        return {
            number: 'INV-2093',
            due: dayjs().startOf('day').add(3, 'day').toDate(),
            supplier: 'Nordlicht Studio',
            lines: [
                { text: 'Brand workshop, two days', amount: 3200 },
                { text: 'Logo and type system', amount: 4800 },
                { text: 'Launch posters, print-ready', amount: 1150 },
            ],
        }
    },
    approve: async (invoiceNumber: string): Promise<string> => {
        await wait(1800)
        return `${invoiceNumber} is approved and queued for payment.`
    },
}
