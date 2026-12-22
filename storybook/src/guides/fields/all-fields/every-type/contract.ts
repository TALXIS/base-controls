import dayjs from 'dayjs'
import { IRecordReference, SUPPLIERS } from './suppliers'

export interface IContract {
    name: string | null
    supplier: IRecordReference[]
    email: string | null
    status: number | null
    monthlyOrder: number | null
    shops: number | null
    renews: boolean
    startsOn: Date | null
    firstDelivery: Date | null
    unloadingTime: number | null
    blends: number[] | null
    notes: string | null
}

export const STATUSES = [
    { Value: 1, Label: 'Draft', Color: '#8a8886' },
    { Value: 2, Label: 'In review', Color: '#0078d4' },
    { Value: 3, Label: 'Signed', Color: '#107c10' },
    { Value: 4, Label: 'Expired', Color: '#d13438' },
]

export const BLENDS = [
    { Value: 1, Label: 'Espresso', Color: '#8e562e' },
    { Value: 2, Label: 'Filter', Color: '#ca5010' },
    { Value: 3, Label: 'Decaf', Color: '#038387' },
    { Value: 4, Label: 'Seasonal', Color: '#8764b8' },
]

/** What a kilo costs, in euros. */
export const PRICE = 8

const start = dayjs().add(1, 'month').date(15).startOf('day')

export const CONTRACT: IContract = {
    name: 'Coffee beans for all shops',
    supplier: [SUPPLIERS[1]],
    email: 'lena.novak@fabrikam.example',
    status: 2,
    monthlyOrder: 1250.5,
    shops: 12,
    renews: true,
    startsOn: start.toDate(),
    firstDelivery: start.add(3, 'day').hour(7).minute(30).toDate(),
    //in minutes
    unloadingTime: 90,
    blends: [1, 4],
    notes: 'Deliver before the shops open.\nSend one invoice a month to the head office.',
}
