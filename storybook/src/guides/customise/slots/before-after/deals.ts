import dayjs from 'dayjs'
import { IDatasetControlViewsStore, IRibbonCommand } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider, Operators, Type } from '@talxis/frontend/data'

const WON = 4

const STAGES = [
    { Value: 1, Label: 'Qualify', Color: '#605e5c' },
    { Value: 2, Label: 'Propose', Color: '#0078d4' },
    { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
    { Value: WON, Label: 'Won', Color: '#107c10' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
    { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, metadata: { OptionSet: STAGES }, visualSizeFactor: 110 },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'chance', displayName: 'Chance (%)', dataType: DataTypes.WholeNone, visualSizeFactor: 170 },
    { name: 'closes', displayName: 'Closes', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly }, visualSizeFactor: 120 },
]

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', owner: 'Anna Novak', stage: 3, value: 42000, chance: 70, closes: inDays(12) },
    { dealid: 'd2', name: 'Fabrikam: Support plan', owner: 'Ben Carter', stage: 2, value: 12500, chance: 45, closes: inDays(20) },
    { dealid: 'd3', name: 'Northwind: Data move', owner: 'Chloé Martin', stage: 1, value: 28000, chance: 20, closes: inDays(64) },
    { dealid: 'd4', name: 'Litware: Licences', owner: 'David Kim', stage: WON, value: 9000, chance: 100, closes: inDays(-3) },
    { dealid: 'd5', name: 'Tailspin Toys: Training', owner: 'Anna Novak', stage: 2, value: 16500, chance: 40, closes: inDays(33) },
    { dealid: 'd6', name: 'Woodgrove: CRM rollout', owner: 'Ben Carter', stage: 3, value: 61000, chance: 80, closes: inDays(9) },
    { dealid: 'd7', name: 'Proseware: Helpdesk', owner: 'Chloé Martin', stage: WON, value: 14200, chance: 100, closes: inDays(-8) },
]

export const COMMANDS: IRibbonCommand[] = [
    { id: 'new', label: 'New deal', icon: { name: 'Add' }, onExecute: () => { } },
    { id: 'email', label: 'Email owners', icon: { name: 'Mail' }, onExecute: () => { } },
]

export const loadDeals = async (): Promise<IDatasetControlViewsStore> => ({
    provider: new MemoryDataProvider({
        dataSource: DEALS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
        pageSize: 5,
    }),
    getViews: async () => [
        { id: 'all', name: 'All deals' },
        { id: 'open', name: 'Still open' },
        { id: 'won', name: 'Won' },
    ],
    getView: async (viewId, provider) => {
        if (viewId !== 'all') {
            const conditionOperator = viewId === 'won' ? Operators.Equal.Value : Operators.DoesNotEqual.Value
            provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'stage', conditionOperator, value: `${WON}` }] })
        }
        return { columns: COLUMNS }
    },
})
