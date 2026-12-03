import type { IMemoryMarker, IMemoryNonWorkingDay } from '@talxis/base-controls/gantt'
import dayjs from 'dayjs'

//today falls in week 4 of the plan
const WEEK_0 = dayjs().startOf('week').add(1, 'day').subtract(4, 'week')
const onWeekday = (weekday: number) => (week: number) => WEEK_0.add(week, 'week').add(weekday, 'day').format('YYYY-MM-DD')

export const monday = onWeekday(0)
export const tuesday = onWeekday(1)
export const wednesday = onWeekday(2)
export const thursday = onWeekday(3)
export const friday = onWeekday(4)

const everyYear = (id: string, date: string, description: string, endDate?: string): IMemoryNonWorkingDay => ({ id, date, endDate, description, recurrence: 'FREQ=YEARLY' })

//the Czech public holidays that fall on the same date every year
export const HOLIDAYS: IMemoryNonWorkingDay[] = [
    everyYear('newyear', '2020-01-01', 'New Year\'s Day'),
    everyYear('labour', '2020-05-01', 'Labour Day'),
    everyYear('liberation', '2020-05-08', 'Liberation Day'),
    everyYear('cyrilmethodius', '2020-07-05', 'Saints Cyril and Methodius Day'),
    everyYear('janhus', '2020-07-06', 'Jan Hus Day'),
    everyYear('statehood', '2020-09-28', 'Statehood Day'),
    everyYear('independence', '2020-10-28', 'Independence Day'),
    everyYear('freedom', '2020-11-17', 'Freedom and Democracy Day'),
    everyYear('christmas', '2020-12-24', 'Christmas', '2020-12-26'),
]

export const MILESTONES: IMemoryMarker[] = [
    { id: 'moveinday', text: 'Move-in day', date: monday(11) },
]
