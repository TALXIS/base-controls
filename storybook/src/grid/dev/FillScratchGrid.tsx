import React from 'react'
import { Dropdown, IDropdownOption, Stack, Text, Toggle } from '@fluentui/react'
import { createAggregationModule, createCellRangeSelectionModule, createClipboardModule, createEditingModule, createGroupingModule, DatasetControl, Grid, IGrid, IGridModule, PcfContextProvider } from '@talxis/base-controls'
import { createFormatting, DataType, DataTypes, getLocaleFromLanguageId, IColumn, IRawRecord, IRecord, IRecordSaveOperationResult, MemoryDataProvider, Operators } from '@talxis/base-controls/data'
import { COLUMNS as SCRATCH_COLUMNS, getDataSource as getScratchDataSource, PRIMARY_ID } from './scratchGridData'

const CULTURES = [
    { key: 'cs-CZ', lcid: 1029 },
    { key: 'en-US', lcid: 1033 },
    { key: 'de-DE', lcid: 1031 },
]

const ROW_COUNT = 30
const LOG_SIZE = 8

const getMetadata = (dataType: DataType) => ({
    CanBeGrouped: true,
    IsValidForGrid: true,
    IsValidForUpdate: true,
    SupportedFilterConditionOperators: Operators.GetOperatorsForDataType(dataType).map(operator => operator.Value),
})

const SIZE_OPTIONS = [
    { Value: 1, Label: 'Small', Color: '#0078d4' },
    { Value: 2, Label: 'Medium', Color: '#8764b8' },
    { Value: 4, Label: 'Large', Color: '#107c10' },
]

const LOOKUPS: { name: string, dataType: DataType, targets: string[] }[] = [
    { name: 'account', dataType: DataTypes.LookupSimple, targets: ['account'] },
    { name: 'recordowner', dataType: DataTypes.LookupOwner, targets: ['systemuser', 'team'] },
    { name: 'customer', dataType: DataTypes.LookupCustomer, targets: ['account', 'contact'] },
    { name: 'regarding', dataType: DataTypes.LookupRegarding, targets: ['account', 'contact'] },
]

const LOOKUP_NAMES = ['Contoso', 'Fabrikam', 'Northwind']

//beside the column they are filled from or into
const ADDED_COLUMNS: { [after: string]: IColumn } = {
    estimate: { name: 'estimate2', dataType: DataTypes.Decimal, displayName: 'Estimate 2', metadata: { ...getMetadata(DataTypes.Decimal), Precision: 3, SupportedAggregations: ['sum', 'avg', 'max', 'min'] } },
    status: { name: 'size', dataType: DataTypes.OptionSet, displayName: 'Size', metadata: { ...getMetadata(DataTypes.OptionSet), OptionSet: SIZE_OPTIONS } },
}

const COLUMNS: IColumn[] = [
    ...SCRATCH_COLUMNS.flatMap(column => {
        const source = column.name === 'estimate' ? { ...column, metadata: { ...column.metadata, Precision: 3 } } : column
        return ADDED_COLUMNS[column.name] ? [source, ADDED_COLUMNS[column.name]] : [source]
    }),
    ...LOOKUPS.map(({ name, dataType, targets }): IColumn => ({ name, dataType, displayName: name, metadata: { ...getMetadata(dataType), Targets: targets } })),
].map(column => ({ ...column, displayName: `${column.displayName} (${column.dataType})`, visualSizeFactor: 220 }))

const DECIMALS = [5.3, 5.5, 5.125, 1234.5, -0.5, 0, null]
const CURRENCIES = [5.3, 98765.43, -12.5, 1000000, 0, null]
const WHOLES = [1, 2, 1234, -5, 0, null]

const getLookupValues = (index: number): IRawRecord => Object.assign({}, ...LOOKUPS.map(({ name, targets }) => {
    const lookupIndex = index % LOOKUP_NAMES.length
    return {
        [`_${name}_value`]: `00000000-0000-0000-0000-00000000000${lookupIndex + 1}`,
        [`_${name}_value@Microsoft.Dynamics.CRM.lookuplogicalname`]: targets[0],
        [`_${name}_value@OData.Community.Display.V1.FormattedValue`]: LOOKUP_NAMES[lookupIndex],
    }
}))

const getDataSource = (): IRawRecord[] => getScratchDataSource(ROW_COUNT).map((record, index) => ({
    ...record,
    ...getLookupValues(index),
    estimate: DECIMALS[index % DECIMALS.length],
    estimate2: index + 0.25,
    budget: CURRENCIES[index % CURRENCIES.length],
    priority: WHOLES[index % WHOLES.length],
    size: SIZE_OPTIONS[index % SIZE_OPTIONS.length].Value,
}))

const NO_GROUPING = 'none'
const GROUP_COLUMN_NAMES = ['status', 'size', 'priority', 'account']
const GROUP_OPTIONS: IDropdownOption[] = [
    { key: NO_GROUPING, text: 'None' },
    ...GROUP_COLUMN_NAMES.map(name => ({ key: name, text: COLUMNS.find(column => column.name === name)!.displayName! })),
]

interface IWrite {
    id: number
    recordId: string
    columnName: string
    value: unknown
    status: string
}

const getTypeName = (value: unknown): string => {
    switch (true) {
        case value === null:
            return 'null'
        case value instanceof Date:
            return 'Date'
        case Array.isArray(value):
            return 'array'
        default:
            return typeof value
    }
}

/** The latest values written into records, newest first. */
const WriteLog = (props: { writes: IWrite[], count: number }) => <div style={{ margin: '0 8px', padding: 8, height: 170, overflow: 'auto', flexShrink: 0, border: '1px solid #edebe9', borderRadius: 4, fontSize: 12, fontFamily: 'Consolas, monospace' }}>
    <div>{props.count === 0 ? 'Fill, paste or edit a cell to see what is written.' : `${props.count} written, latest first`}</div>
    {props.writes.map(write => <div key={write.id}>
        {write.recordId} · <b>{write.columnName}</b> = {JSON.stringify(write.value) ?? 'undefined'} ({getTypeName(write.value)}) · {write.status}
    </div>)}
</div>

const enableOneClickEdit = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        for (const colDef of columnDefs.filter(({ colId }) => COLUMNS.some(column => column.name === colId))) {
            //grouping turns it off on the column the rows are grouped by
            colDef.context = { oneClickEdit: true, ...colDef.context }
        }
    })
}

const createModules = (enableAutoSave: boolean): IGridModule[] => [
    createEditingModule({ enableAutoSave }),
    createClipboardModule(),
    createCellRangeSelectionModule({ handle: { mode: 'fill' } }),
    createGroupingModule({ defaultExpandedLevel: 0 }),
    createAggregationModule(),
]

const FillGrid = (props: { culture: string, enableAutoSave: boolean, groupBy: string }) => {
    const lcid = CULTURES.find(culture => culture.key === props.culture)!.lcid
    const provider = React.useMemo(() => {
        const result = new MemoryDataProvider({
            dataSource: getDataSource(),
            metadata: { PrimaryIdAttribute: PRIMARY_ID, PrimaryNameAttribute: 'name', LogicalName: 'mem_task', EntitySetName: 'mem_tasks' },
            columns: COLUMNS,
            formatting: createFormatting({ formatInfoCultureName: props.culture, locale: getLocaleFromLanguageId(lcid) }),
        })
        if (props.groupBy !== NO_GROUPING) {
            result.grouping.addGroupBy({ columnName: props.groupBy, alias: `${props.groupBy}_group` })
        }
        return result
    }, [])
    const modules = React.useMemo(() => createModules(props.enableAutoSave), [])
    const [writes, setWrites] = React.useState<IWrite[]>([])

    React.useEffect(() => {
        const onValueChanged = (record: IRecord, columnName: string, value: unknown) => setWrites(previous => [
            { id: previous.length, recordId: record.getRecordId(), columnName, value, status: 'not saved' },
            ...previous,
        ])
        const onSaved = (result: IRecordSaveOperationResult) => {
            const status = `${result.success ? 'saved' : 'save failed'} ${new Date().toLocaleTimeString()}`
            setWrites(previous => previous.map(write => write.recordId === result.recordId && write.status === 'not saved' ? { ...write, status } : write))
        }
        provider.addEventListener('onRecordColumnValueChanged', onValueChanged)
        provider.addEventListener('onAfterRecordSaved', onSaved)
        provider.refresh()
        return () => {
            provider.removeEventListener('onRecordColumnValueChanged', onValueChanged)
            provider.removeEventListener('onAfterRecordSaved', onSaved)
        }
    }, [provider])

    return <PcfContextProvider userSettings={{ formatInfoCultureName: props.culture, lcid }}>
        <WriteLog writes={writes.slice(0, LOG_SIZE)} count={writes.length} />
        <DatasetControl.Root height='100%' onLoad={async () => ({ provider })}>
            <DatasetControl.Body>
                <Grid.ClientSide modules={modules} onSetup={enableOneClickEdit} height='100%' enableNavigation enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </PcfContextProvider>
}

/** A grid with a column of every data type, to copy, paste and fill by hand. */
export const FillScratchGrid = () => {
    const [culture, setCulture] = React.useState('cs-CZ')
    const [enableAutoSave, setEnableAutoSave] = React.useState(false)
    const [groupBy, setGroupBy] = React.useState(NO_GROUPING)
    const cultureOptions: IDropdownOption[] = CULTURES.map(({ key }) => ({ key, text: key }))

    return <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, gap: 8 }}>
        <Stack horizontal verticalAlign='end' tokens={{ childrenGap: 16, padding: 8 }} wrap>
            <Dropdown label='Formatting' selectedKey={culture} options={cultureOptions} onChange={(_, option) => setCulture(`${option!.key}`)} styles={{ root: { width: 140 } }} />
            <Dropdown label='Group by' selectedKey={groupBy} options={GROUP_OPTIONS} onChange={(_, option) => setGroupBy(`${option!.key}`)} styles={{ root: { width: 220 } }} />
            <Toggle label='Auto-save' checked={enableAutoSave} onChange={(_, checked) => setEnableAutoSave(!!checked)} styles={{ root: { marginBottom: 4 } }} />
            <Text variant='small' style={{ paddingBottom: 6, color: '#605e5c' }}>
                Select cells and drag the corner to fill, or copy and paste them. Changing a setting starts over with the original data.
            </Text>
        </Stack>
        <FillGrid key={`${culture}-${enableAutoSave}-${groupBy}`} culture={culture} enableAutoSave={enableAutoSave} groupBy={groupBy} />
    </div>
}
