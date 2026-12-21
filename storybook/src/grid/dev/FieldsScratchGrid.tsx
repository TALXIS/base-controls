import React from 'react'
import { Text } from '@fluentui/react'
import { createClipboardModule, createEditingModule, DatasetControl, Grid, IGrid, IGridColumnContext, IGridModule, PcfContextProvider } from '@talxis/base-controls'
import { DataType, DataTypes, IColumn, IRawRecord, MemoryDataProvider, Operators } from '@talxis/base-controls/data'
import { COLUMNS as SCRATCH_COLUMNS, getDataSource as getScratchDataSource, PRIMARY_ID } from './scratchGridData'

/** A copy of a column with its own settings, drawn right after the column it copies. */
interface IVariant {
    source: string
    label: string
    autoHeight?: boolean
    context?: IGridColumnContext
}

const ON = { raw: true }
const OFF = { raw: false }
const icon = (iconName: string) => ({ raw: { iconName } })
const text = (raw: string) => ({ raw })

const VARIANTS: IVariant[] = [
    { source: 'name', label: 'icon, copy, delete', context: { control: { renderer: { parameters: { PrefixIcon: icon('TaskLogo') } }, editor: { parameters: { EnableCopyButton: ON, EnableDeleteButton: ON } } } } },
    { source: 'owner', label: 'placeholder, suffix icon', context: { control: { parameters: { Placeholder: text('Unassigned') }, renderer: { parameters: { SuffixIcon: icon('Contact') } } } } },
    { source: 'status', label: 'no colours, icon', context: { control: { parameters: { EnableOptionSetColors: OFF }, renderer: { parameters: { PrefixIcon: icon('Flag') } } } } },
    { source: 'estimate', label: 'spin button, left', context: { alignment: 'left', control: { editor: { parameters: { EnableSpinButton: ON } } } } },
    { source: 'due', label: 'no weekends, icon', context: { control: { editor: { parameters: { RestrictedDaysOfWeek: text('[0,6]') } }, renderer: { parameters: { PrefixIcon: icon('Calendar') } } } } },
    { source: 'summary', label: 'auto height', autoHeight: true },
    { source: 'summary', label: 'auto height, icon, placeholder', autoHeight: true, context: { control: { parameters: { Placeholder: text('No summary') }, renderer: { parameters: { SuffixIcon: icon('Info') } } } } },
    { source: 'email', label: 'type icon, copy', context: { control: { parameters: { EnableTypeSuffix: ON, EnableCopyButton: ON } } } },
    { source: 'phone', label: 'type icon, icon', context: { control: { parameters: { EnableTypeSuffix: ON }, renderer: { parameters: { PrefixIcon: icon('Phone') } } } } },
    { source: 'url', label: 'type icon, suffix icon', context: { control: { parameters: { EnableTypeSuffix: ON }, renderer: { parameters: { SuffixIcon: icon('OpenInNewWindow') } } } } },
    { source: 'notes', label: 'no auto height' },
    { source: 'notes', label: 'auto height, icon, copy', autoHeight: true, context: { control: { parameters: { EnableCopyButton: ON }, renderer: { parameters: { PrefixIcon: icon('EditNote') } } } } },
    { source: 'notes', label: 'auto height, placeholder', autoHeight: true, context: { control: { parameters: { Placeholder: text('No notes yet') } } } },
    { source: 'notes', label: 'auto height, centre, delete', autoHeight: true, context: { alignment: 'center', control: { parameters: { EnableDeleteButton: ON } } } },
    { source: 'priority', label: 'spin button, centre', context: { alignment: 'center', control: { editor: { parameters: { EnableSpinButton: ON } } } } },
    { source: 'budget', label: 'icon, delete', context: { control: { parameters: { EnableDeleteButton: ON }, renderer: { parameters: { PrefixIcon: icon('Money') } } } } },
    { source: 'createdon', label: 'no month picker, icon', context: { control: { editor: { parameters: { EnableMonthPicker: OFF } }, renderer: { parameters: { SuffixIcon: icon('Clock') } } } } },
    { source: 'tags', label: 'no colours, auto height', autoHeight: true, context: { control: { parameters: { EnableOptionSetColors: OFF } } } },
    { source: 'billable', label: 'no colours', context: { control: { parameters: { EnableOptionSetColors: OFF } } } },
    { source: 'approved', label: 'icon, centre', context: { alignment: 'center', control: { renderer: { parameters: { PrefixIcon: icon('CheckMark') } } } } },
    { source: 'duration', label: '8 h day, presets', context: { control: { parameters: { HoursPerDay: { raw: 8 }, DurationOptions: text('[30,60,240,480,960]') } } } },
    { source: 'language', label: 'icon', context: { control: { renderer: { parameters: { PrefixIcon: icon('LocaleLanguage') } } } } },
    { source: 'timezone', label: 'icon', context: { control: { renderer: { parameters: { PrefixIcon: icon('World') } } } } },
    { source: 'attachment', label: 'icon, centre', context: { alignment: 'center', control: { renderer: { parameters: { PrefixIcon: icon('Attach') } } } } },
    { source: 'photo', label: 'centre', context: { alignment: 'center' } },
    { source: 'kind', label: 'placeholder, icon', context: { control: { parameters: { Placeholder: text('No kind') }, renderer: { parameters: { SuffixIcon: icon('Tag') } } } } },
    { source: 'payload', label: 'auto height', autoHeight: true },
    { source: 'account', label: 'no navigation, icon', context: { control: { parameters: { EnableNavigation: OFF }, renderer: { parameters: { PrefixIcon: icon('CityNext') } } } } },
    { source: 'recordowner', label: 'placeholder', context: { control: { parameters: { Placeholder: text('Nobody') } } } },
    { source: 'customer', label: 'inline new', context: { control: { editor: { parameters: { IsInlineNewEnabled: ON } } } } },
    { source: 'regarding', label: 'suffix icon, right', context: { alignment: 'right', control: { renderer: { parameters: { SuffixIcon: icon('Link') } } } } },
]

//multiline text is shown only in its copies
const MULTILINE_TYPES = new Set<string>([DataTypes.Multiple, DataTypes.SingleLineTextArea])

const getMetadata = (dataType: DataType) => ({
    IsValidForGrid: true,
    IsValidForUpdate: true,
    SupportedFilterConditionOperators: Operators.GetOperatorsForDataType(dataType).map(operator => operator.Value),
})

const LOOKUPS: { name: string, dataType: DataType, targets: string[], displayName: string }[] = [
    { name: 'account', dataType: DataTypes.LookupSimple, targets: ['account'], displayName: 'Account' },
    { name: 'recordowner', dataType: DataTypes.LookupOwner, targets: ['systemuser', 'team'], displayName: 'Record owner' },
    { name: 'customer', dataType: DataTypes.LookupCustomer, targets: ['account', 'contact'], displayName: 'Customer' },
    { name: 'regarding', dataType: DataTypes.LookupRegarding, targets: ['account', 'contact'], displayName: 'Regarding' },
]

const LOOKUP_NAMES = ['Contoso', 'Fabrikam', 'Northwind']

const SOURCE_COLUMNS: IColumn[] = [
    ...SCRATCH_COLUMNS,
    ...LOOKUPS.map(({ name, dataType, targets, displayName }): IColumn => ({ name, dataType, displayName, visualSizeFactor: 160, metadata: { ...getMetadata(dataType), Targets: targets } })),
]

const getVariantName = (variant: IVariant) => `${variant.source}_${VARIANTS.indexOf(variant)}`

const COLUMNS: IColumn[] = SOURCE_COLUMNS.flatMap(column => [
    ...MULTILINE_TYPES.has(column.dataType) ? [] : [column],
    ...VARIANTS.filter(variant => variant.source === column.name).map(variant => ({ ...column, name: getVariantName(variant), displayName: `${column.displayName} · ${variant.label}`, visualSizeFactor: Math.max(column.visualSizeFactor ?? 0, 200) })),
])

const LONG_TEXTS = [
    'Short.',
    'Two lines:\nthe second one is here.',
    'A paragraph long enough to wrap a few times in a narrow column, so a row that grows to fit it is easy to tell apart from one that does not.',
    'First line\nSecond line\nThird line\nFourth line\nFifth line',
    '',
    'One\nTwo\nThree\nFour\nFive\nSix\nSeven\nEight',
    'A single line that is far too long to fit in the width of the column and has to be wrapped onto more lines.',
]

const ROW_COUNT = 30

const getLookupValues = (index: number): IRawRecord => Object.assign({}, ...LOOKUPS.map(({ name, targets }) => {
    const lookupIndex = index % LOOKUP_NAMES.length
    return {
        [`_${name}_value`]: `00000000-0000-0000-0000-00000000000${lookupIndex + 1}`,
        [`_${name}_value@Microsoft.Dynamics.CRM.lookuplogicalname`]: targets[lookupIndex % targets.length],
        [`_${name}_value@OData.Community.Display.V1.FormattedValue`]: LOOKUP_NAMES[lookupIndex],
    }
}))

//each value the column is read from: its own, the file's details, and the lookup's annotations
const getVariantValues = (record: IRawRecord, variant: IVariant): IRawRecord => {
    const name = getVariantName(variant)
    return Object.fromEntries(Object.entries(record).flatMap(([key, value]): [string, unknown][] => {
        if (key === variant.source || key.startsWith(`${variant.source}.`)) {
            return [[`${name}${key.slice(variant.source.length)}`, value]]
        }
        if (key.startsWith(`_${variant.source}_value`)) {
            return [[`_${name}_value${key.slice(`_${variant.source}_value`.length)}`, value]]
        }
        return []
    }))
}

const getDataSource = (): IRawRecord[] => getScratchDataSource(ROW_COUNT).map((scratch, index) => {
    const record: IRawRecord = {
        ...scratch,
        ...getLookupValues(index),
        summary: LONG_TEXTS[(index + 2) % LONG_TEXTS.length],
        notes: LONG_TEXTS[index % LONG_TEXTS.length],
        //every fifth row is empty, so placeholders show
        ...(index % 5 === 4 ? { owner: null, kind: null, _recordowner_value: null } : {}),
    }
    return Object.assign(record, ...VARIANTS.map(variant => getVariantValues(record, variant)))
})

const VARIANTS_BY_NAME = new Map(VARIANTS.map(variant => [getVariantName(variant), variant]))

const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        for (const colDef of columnDefs) {
            const variant = VARIANTS_BY_NAME.get(colDef.colId!)
            if (!variant) {
                continue
            }
            colDef.autoHeight = variant.autoHeight
            colDef.context = { ...colDef.context, ...variant.context }
        }
    })
}

const MODULES: IGridModule[] = [createEditingModule(), createClipboardModule()]

/** Every field type as it comes, each followed by copies with their own parameters, icons and heights. */
export const FieldsScratchGrid = () => {
    const provider = React.useMemo(() => new MemoryDataProvider({
        dataSource: getDataSource(),
        metadata: { PrimaryIdAttribute: PRIMARY_ID, PrimaryNameAttribute: 'name', LogicalName: 'mem_task', EntitySetName: 'mem_tasks' },
        columns: COLUMNS,
    }), [])

    React.useEffect(() => {
        provider.refresh()
    }, [provider])

    return <PcfContextProvider userSettings={{ formatInfoCultureName: 'en-US', lcid: 1033 }}>
        <Text variant='small' style={{ padding: 8, color: '#605e5c' }}>
            Each column is followed by copies named after what they change. Open a cell to see the editor's parameters.
        </Text>
        <DatasetControl.Root height='100%' onLoad={async () => ({ provider })}>
            <DatasetControl.Body>
                <Grid.ClientSide modules={MODULES} onSetup={onSetup} height='100%' enableNavigation enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </PcfContextProvider>
}
