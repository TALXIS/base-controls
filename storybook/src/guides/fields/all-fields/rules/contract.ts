import dayjs from 'dayjs'
import { IRecordReference } from './suppliers'

export interface IContract {
    name: string | null
    supplier: IRecordReference[]
    yearlyValue: number | null
    blends: number[] | null
    startsOn: Date | null
    unloadingTime: number | null
    renews: boolean
    status: number | null
}

export const DRAFT = 1
export const SIGNED = 2

export const STATUSES = [
    { Value: DRAFT, Label: 'Draft', Color: '#8a8886' },
    { Value: SIGNED, Label: 'Signed', Color: '#107c10' },
]

export const BLENDS = [
    { Value: 1, Label: 'Espresso', Color: '#8e562e' },
    { Value: 2, Label: 'Filter', Color: '#ca5010' },
    { Value: 3, Label: 'Decaf', Color: '#038387' },
]

export const CONTRACT: IContract = {
    name: 'Coffee beans for all shops',
    supplier: [],
    yearlyValue: 140000,
    blends: [1, 2],
    startsOn: dayjs().add(1, 'month').date(15).startOf('day').toDate(),
    unloadingTime: 90,
    renews: true,
    status: DRAFT,
}

const BUDGET = 125000

/** What stops the contract from being signed, by field. */
export const getErrors = (contract: IContract) => ({
    name: contract.name ? undefined : 'Name the contract.',
    supplier: contract.supplier.length ? undefined : 'Choose a supplier.',
    yearlyValue: typeof contract.yearlyValue === 'number' && contract.yearlyValue <= BUDGET ? undefined : 'The budget is 125,000 a year.',
})

export type IContractErrors = ReturnType<typeof getErrors>
