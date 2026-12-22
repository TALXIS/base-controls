import dayjs from 'dayjs'
import { IDatasetControlViewsStore } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider, Operators, Type } from '@talxis/frontend/data'

const STATES = [
    { Value: 1, Label: 'Booked in', Color: '#8764b8' },
    { Value: 2, Label: 'Waiting for parts', Color: '#c19c00' },
    { Value: 3, Label: 'In repair', Color: '#ca5010' },
    { Value: 4, Label: 'Test ride', Color: '#0f6cbd' },
    { Value: 5, Label: 'Ready', Color: '#107c10' },
]

const COLUMNS: IColumn[] = [
    { name: 'bike', displayName: 'Bike', dataType: DataTypes.SingleLineText },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText },
    { name: 'state', displayName: 'State', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATES } },
    { name: 'promised', displayName: 'Promised', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
]

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

const JOBS = [
    { jobid: 'j1', bike: 'Red city bike', customer: 'Marta Nowak', state: 1, promised: inDays(3) },
    { jobid: 'j2', bike: 'Cargo bike', customer: 'Ben Carter', state: 1, promised: inDays(5) },
    { jobid: 'j3', bike: 'Racing bike', customer: 'Inês Costa', state: 3, promised: inDays(1) },
    { jobid: 'j4', bike: 'Kids\' bike', customer: 'Ben Carter', state: 4, promised: inDays(1) },
    { jobid: 'j5', bike: 'Folding bike', customer: 'Aoife Byrne', state: 5, promised: inDays(0) },
]

export const loadJobs = async (): Promise<IDatasetControlViewsStore> => ({
    provider: new MemoryDataProvider({
        dataSource: JOBS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'jobid', PrimaryNameAttribute: 'bike', LogicalName: 'job', QuickFindColumns: ['bike', 'customer'] },
    }),
    getViews: async () => [{ id: 'all', name: 'All bikes' }, { id: 'open', name: 'Still in the workshop' }],
    getView: async (viewId, provider) => {
        if (viewId === 'open') {
            provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'state', conditionOperator: Operators.DoesNotEqual.Value, value: '5' }] })
        }
        return { columns: COLUMNS }
    },
})
