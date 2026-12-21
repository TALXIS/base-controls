import dayjs from 'dayjs'
import { IDataProvider, IRecord } from '@talxis/base-controls/data'
import { deals } from './deals'

export const WON = 4
export const LOST = 5

//a group or a total row stands for many deals
export const isSummaryRow = (record: IRecord) => record.getDataProvider().getSummarizationType() !== 'none'

export const isClosed = (deal: IRecord) => [WON, LOST].includes(Number(deal.getValue('stage')))

/** Whether a close date has passed, or falls within the next seven days. */
export const getCloseDateState = (closeDate: Date | null | undefined) => {
    if (!closeDate) {
        return undefined
    }
    const days = dayjs(closeDate).startOf('day').diff(dayjs().startOf('day'), 'day')
    return days < 0 ? 'overdue' : days <= 7 ? 'dueThisWeek' : undefined
}

export const isOverdue = (deal: IRecord) => !isSummaryRow(deal) && !isClosed(deal) && getCloseDateState(deal.getValue('closedate')) === 'overdue'

const LARGEST_VALUE = Math.max(...deals.map(deal => Number(deal.value)))

/** How big a value is next to the largest deal, from 0 to 1. */
export const getValueShare = (value: number) => value / LARGEST_VALUE

//a grouped deal is held by the provider of its group
export const findDeal = (provider: IDataProvider, recordId: string) => [provider, ...provider.getGroupedRecordDataProviders(true)].map(source => source.getRecordsMap()[recordId]).find(Boolean)
