import dayjs from 'dayjs'
import { AggregationFunction, DataType, DataTypes, IColumn, IRawRecord, Operators } from '@talxis/base-controls/data'

export const DEAL_PRIMARY_ID = 'docs_dealid'

//what sorting, filtering, grouping and editing read off a column
const metadataFor = (dataType: DataType) => ({
    IsValidForGrid: true,
    IsValidForUpdate: true,
    CanBeGrouped: true,
    SupportedFilterConditionOperators: Operators.GetOperatorsForDataType(dataType).map(operator => operator.Value),
})

const TOTALS: AggregationFunction[] = ['sum', 'avg', 'max', 'min']

const column = (name: string, displayName: string, dataType: DataType, visualSizeFactor: number, metadata: object = {}): IColumn => ({
    name, displayName, dataType, visualSizeFactor, metadata: { ...metadataFor(dataType), ...metadata },
})

export const DEAL_COLUMNS: IColumn[] = [
    column('name', 'Deal', DataTypes.SingleLineText, 230),
    column('stage', 'Stage', DataTypes.OptionSet, 130, { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
        { Value: 4, Label: 'Won', Color: '#107c10' },
        { Value: 5, Label: 'Lost', Color: '#a4262c' },
    ] }),
    column('value', 'Value', DataTypes.Currency, 130, { SupportedAggregations: TOTALS }),
    column('discount', 'Discount (%)', DataTypes.Decimal, 120, { SupportedAggregations: TOTALS, Precision: 1 }),
    column('closedate', 'Close date', DataTypes.DateAndTimeDateOnly, 120),
    column('probability', 'Probability (%)', DataTypes.WholeNone, 130, { SupportedAggregations: TOTALS }),
    column('owner', 'Account manager', DataTypes.SingleLineText, 160),
    column('recurring', 'Recurring', DataTypes.TwoOptions, 100, { OptionSet: [
        { Value: 0, Label: 'No', Color: '#605e5c' },
        { Value: 1, Label: 'Yes', Color: '#107c10' },
    ] }),
    column('nextstep', 'Next step', DataTypes.SingleLineTextArea, 170),
    column('notes', 'Notes', DataTypes.Multiple, 280),
]

const ACCOUNTS = ['Contoso', 'Fabrikam', 'Northwind', 'Adventure Works', 'Litware', 'Tailspin Toys', 'Woodgrove Bank', 'Proseware', 'Alpine Ski House', 'Wide World Importers']
const DEALS = ['CRM rollout', 'Support renewal', 'Data migration', 'Licence upgrade', 'Onboarding package']
const OWNERS = ['Anna Novak', 'Ben Carter', 'Chloé Martin', 'David Kim']
const PROBABILITIES = [20, 45, 70, 100]
const NEXT_STEPS = ['Send the proposal', 'Book a demo', 'Chase the signature', 'Agree the scope', 'Review the contract']
const NOTES = ['Waiting on legal.', 'The new sponsor wants a fresh demo.', 'Asked for a discount on the second year.', 'Procurement needs three references.', 'No reply since the last call.']

const today = dayjs().startOf('day')

//30 deals whose close dates fall around today
export const DEAL_ROWS: IRawRecord[] = Array.from({ length: 30 }, (_, index) => ({
    [DEAL_PRIMARY_ID]: `deal-${index + 1}`,
    name: `${ACCOUNTS[index % ACCOUNTS.length]}: ${DEALS[(index + Math.floor(index / ACCOUNTS.length)) % DEALS.length]}`,
    owner: OWNERS[index % OWNERS.length],
    stage: index % 9 === 4 ? 5 : (index % 4) + 1,
    value: 4000 + ((index * 7) % 12) * 2500,
    probability: index % 9 === 4 ? 0 : PROBABILITIES[index % PROBABILITIES.length],
    closedate: index % 6 === 0 ? null : today.add(index * 5 - 35, 'day').toISOString(),
    recurring: index % 3 !== 0,
    discount: (index % 5) * 2.5,
    nextstep: NEXT_STEPS[index % NEXT_STEPS.length],
    notes: NOTES[index % NOTES.length],
}))
