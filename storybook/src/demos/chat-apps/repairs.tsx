import React from 'react'
import dayjs from 'dayjs'
import { PanelType } from '@fluentui/react'
import {
    createAggregationModule, createEditingModule, createFilteringModule, createMemoryRecord, createSortingModule,
    DatasetControl, Form, Grid, Panel, usePcfContext,
} from '@talxis/frontend'
import type { IDatasetControl, IGrid, IRibbonCommand } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, MemoryDataProvider } from '@talxis/frontend/data'
import type { IColumn, IRawRecord, IRecord } from '@talxis/frontend/data'

const WAITING = 1
const IN_REPAIR = 2
const DONE = 3

//counted from today, so the example always has late repairs
const getDay = (daysFromToday: number) => dayjs().add(daysFromToday, 'day').format('YYYY-MM-DD')

let repairs: IRawRecord[] = [
    { id: '1', bike: 'Green city bike', problem: 'Rear brake rubs on the rim', customer: 'Alex Novak', status: IN_REPAIR, price: 35, due: getDay(-4) },
    { id: '2', bike: 'Black cargo e-bike', problem: 'Battery does not charge', customer: 'Robin Meyer', status: WAITING, price: 240, due: getDay(-2) },
    { id: '3', bike: 'Red road bike', problem: 'Chain skips under load', customer: 'Kim Berger', status: DONE, price: 62.5, due: getDay(-1) },
    { id: '4', bike: 'Blue mountain bike', problem: 'Fork leaks oil', customer: 'Dana Ortiz', status: IN_REPAIR, price: 145, due: getDay(0) },
    { id: '5', bike: 'White folding bike', problem: 'Flat tyre, cut sidewall', customer: 'Sam Keller', status: WAITING, price: 28, due: getDay(1) },
    { id: '6', bike: 'Grey gravel bike', problem: 'Front wheel is out of true', customer: 'Maya Patel', status: WAITING, price: 45, due: getDay(2) },
    { id: '7', bike: 'Yellow kids bike', problem: 'Pedal thread is stripped', customer: 'Tom Fischer', status: DONE, price: 19.9, due: getDay(3) },
    { id: '8', bike: 'Black touring bike', problem: 'Bottom bracket creaks', customer: 'Lena Horak', status: WAITING, price: 79.9, due: getDay(5) },
    { id: '9', bike: 'Orange BMX', problem: 'Headset is loose', customer: 'Jonas Weber', status: WAITING, price: 20, due: getDay(7) },
]

const COLUMNS: IColumn[] = [
    { name: 'bike', displayName: 'Bike', dataType: DataTypes.SingleLineText, visualSizeFactor: 150, metadata: { RequiredLevel: 2 } },
    { name: 'problem', displayName: 'What is wrong', dataType: DataTypes.SingleLineText, visualSizeFactor: 220, metadata: { RequiredLevel: 2 } },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: WAITING, Label: 'Waiting', Color: '#c19c00' },
        { Value: IN_REPAIR, Label: 'In repair', Color: '#0f6cbd' },
        { Value: DONE, Label: 'Done', Color: '#107c10' },
    ] } },
    { name: 'price', displayName: 'Price', dataType: DataTypes.Currency, visualSizeFactor: 130, aggregation: { aggregationFunction: 'sum' } },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { RequiredLevel: 2, Behavior: DateTimeBehavior.DateOnly } },
]

const METADATA = { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'bike', LogicalName: 'repair', QuickFindColumns: ['bike', 'problem', 'customer'] }

const loadRepairs = async () => ({
    provider: new MemoryDataProvider({
        dataSource: repairs,
        columns: COLUMNS,
        metadata: METADATA,
        sorting: [{ name: 'due', sortDirection: 0 }],
    }),
})

const isDone = (repair: IRecord) => Number(repair.getValue('status')) === DONE
const isLate = (repair: IRecord) => !isDone(repair) && dayjs(repair.getValue('due')).isBefore(dayjs(), 'day')

const setUpGrid = (grid: IGrid) => {
    //a cell can keep the record of the load before, and the command would change that one
    grid.events.addEventListener('onDataLoaded', () => grid.services.get('gridApi').redrawRows())

    grid.cells.hooks.theme.add((builder, { record, columnName, row }) => {
        if (row === 'record' && isLate(record)) {
            builder.tint(grid.fluentTheme.palette.red, columnName === 'due' ? 'strong' : 'subtle')
        }
    })

    grid.cells.hooks.commands.add((result, { record, columnName, row }) => {
        if (row === 'record' && columnName === 'problem' && !isDone(record)) {
            result.commands.push({
                key: 'done',
                text: 'Mark as done',
                iconName: 'CheckMark',
                iconOnly: true,
                onExecute: () => { grid.fields.get(record, 'status').setValue(DONE) },
            })
        }
    })
}

const GRID_MODULES = [createEditingModule({ enableAutoSave: true }), createSortingModule(), createFilteringModule(), createAggregationModule()]

const createDraft = () => createMemoryRecord({
    columns: COLUMNS,
    data: { id: crypto.randomUUID(), status: WAITING, due: getDay(3) },
    metadata: METADATA,
    save: async record => {
        repairs = [...repairs, record.toRawData()]
        return { recordId: record.getRecordId(), success: true, fields: [] }
    },
})

const FORM_FIELDS = ['customer', 'bike', 'problem', 'price', 'due']

interface INewRepairPanelProps {
    onSaved: () => void
    onClose: () => void
}

const NewRepairPanel = (props: INewRepairPanelProps) => {
    const { navigation } = usePcfContext()
    const [draft] = React.useState(createDraft)

    const onDismiss = async (event?: { preventDefault: () => void }) => {
        //Fluent's panel closes itself otherwise
        event?.preventDefault()
        //a field writes its text when it loses focus
        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur()
        }
        if (draft.isDirty()) {
            const { confirmed } = await navigation.openConfirmDialog({ title: 'Discard the repair?', text: 'The new repair is not saved yet. Close without saving?' })
            if (!confirmed) {
                return
            }
        }
        props.onClose()
    }

    return <Panel isOpen type={PanelType.medium} headerText='New repair' closeButtonAriaLabel='Close' onDismiss={onDismiss}>
        <Form.Root
            onLoad={async () => ({ record: draft })}
            onAfterSave={({ success }) => { if (success) props.onSaved() }}>
            <Form.Ribbon />
            <Form.Notifications />
            <Form.Section label='Repair' showLabel={false} layout={{ lg: 1 }} cellLabelPosition='Top'>
                {FORM_FIELDS.map(name => <Form.Field key={name} name={name}>
                    <Form.Cell><Form.Control /></Form.Cell>
                </Form.Field>)}
            </Form.Section>
        </Form.Root>
    </Panel>
}

const GridExample = () => {
    const controlRef = React.useRef<IDatasetControl>()
    const [isAdding, setIsAdding] = React.useState(false)

    const loadCommands = (): IRibbonCommand[] => [
        { id: 'new', label: 'New repair', icon: { name: 'Add' }, onExecute: () => setIsAdding(true) },
    ]

    const onSaved = () => {
        setIsAdding(false)
        controlRef.current?.reload()
    }

    return <>
        <DatasetControl.Root onLoad={loadRepairs} onSetup={control => { controlRef.current = control }} height='560px'>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.Ribbon onLoad={loadCommands} />
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Notifications />
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors enableZebra={false} onSetup={setUpGrid} modules={GRID_MODULES} />
            </DatasetControl.Body>
        </DatasetControl.Root>
        {isAdding && <NewRepairPanel onSaved={onSaved} onClose={() => setIsAdding(false)} />}
    </>
}
