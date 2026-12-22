import dayjs from 'dayjs'
import { createMemoryRecord } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior } from '@talxis/frontend/data'

const STAGES = [
    { Value: 1, Label: 'Qualify', Color: '#605e5c' },
    { Value: 2, Label: 'Propose', Color: '#0078d4' },
    { Value: 3, Label: 'Won', Color: '#107c10' },
]

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

//the record holds every column, and each form shows the ones it needs
export const customer = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Customer', dataType: DataTypes.SingleLineText },
        { name: 'telephone1', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
        { name: 'machines', displayName: 'Coffee machines', dataType: DataTypes.WholeNone },
        { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, metadata: { OptionSet: STAGES } },
        { name: 'value', displayName: 'Deal value', dataType: DataTypes.Currency },
        { name: 'closes', displayName: 'Closes on', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
        { name: 'lastvisit', displayName: 'Last visit', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
        { name: 'nextvisit', displayName: 'Next visit', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
        { name: 'fault', displayName: 'What is wrong', dataType: DataTypes.Multiple },
    ],
    data: {
        accountid: 'b1f4c7d2-6a3e-4f08-8d95-7e2c0a9b3d61',
        name: 'Fourth Coffee',
        telephone1: '+44 20 7946 0155',
        machines: 10,
        stage: 2,
        value: 42000,
        closes: inDays(12),
        lastvisit: inDays(-20),
        nextvisit: inDays(3),
        fault: 'The machine on the second floor leaks when it heats up.',
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
})
