import React from 'react'
import { Dropdown, ITheme, mergeStyleSets, Text, useTheme } from '@fluentui/react'
import { GridExampleRunner } from '../grid/GridExampleRunner'
import type { IGridExampleFile } from '../grid/GridLivePreview'
import type { IDemo } from './demo'
import { PageHeader } from '../guides/page-header'

const getStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        padding: '24px 24px 48px',
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        color: theme.semanticColors.bodyText,
    },
    starter: {
        minWidth: 280,
    },
})

const BLANK_CODE = `import { createAggregationModule, createEditingModule, createFilteringModule, createSortingModule, DatasetControl, Grid } from '@talxis/frontend'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const CONTACTS = [
    { id: '1', name: 'Ada Lovelace', company: 'Contoso', email: 'ada@example.com', city: 'London', status: 2 },
    { id: '2', name: 'Grace Hopper', company: 'Fabrikam', email: 'grace@example.com', city: 'New York', status: 1 },
    { id: '3', name: 'Alan Turing', company: 'Northwind Traders', email: 'alan@example.com', city: 'London', status: 2 },
    { id: '4', name: 'Hedy Lamarr', company: 'Litware', email: 'hedy@example.com', city: 'Vienna', status: 3 },
    { id: '5', name: 'Edsger Dijkstra', company: 'Tailspin Toys', email: 'edsger@example.com', city: 'Rotterdam', status: 1 },
    { id: '6', name: 'Joan Clarke', company: 'Adventure Works', email: 'joan@example.com', city: 'London', status: 2 },
    { id: '7', name: 'Katherine Johnson', company: 'Proseware', email: 'katherine@example.com', city: 'New York', status: 3 },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'company', displayName: 'Company', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 1, Label: 'New', Color: '#0f6cbd' },
        { Value: 2, Label: 'Customer', Color: '#107c10' },
        { Value: 3, Label: 'On hold', Color: '#c19c00' },
    ] } },
    { name: 'email', displayName: 'Email', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 210 },
    { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText, visualSizeFactor: 120 },
]

const loadContacts = async () => ({
    provider: new MemoryDataProvider({
        dataSource: CONTACTS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'contact', QuickFindColumns: ['name', 'company', 'city'] },
    }),
})

const GRID_MODULES = [createEditingModule(), createSortingModule(), createFilteringModule(), createAggregationModule()]

const GridExample = () => <DatasetControl.Root onLoad={loadContacts} height='480px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={GRID_MODULES} />
    </DatasetControl.Body>
</DatasetControl.Root>
`

const BLANK_FILES: IGridExampleFile[] = [{ name: 'GridExample.tsx', code: BLANK_CODE }]

const SUGGESTIONS = [
    'Turn this into a CRM: companies with an industry, a revenue column with a total and a status in colour',
    'Build a repair shop for bikes: what is wrong, a price, a due date, and the late ones in red',
    'Build a project plan with a task tree and a Gantt chart',
    'Open a contact in a side panel with a form when its name is clicked',
    'Show the contacts as pins on a map beside the list',
    'Add a view switcher with "All contacts" and "London only"',
]

export interface IPlaygroundPageProps {
    demos: IDemo[]
}

/** A free sandbox: start from scratch or from a demo, edit the code, or ask the assistant. */
export const PlaygroundPage = (props: IPlaygroundPageProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const [starterId, setStarterId] = React.useState('blank')
    const starter = props.demos.find(demo => demo.id === starterId)

    return <div className={styles.root}>
        <PageHeader title='Playground' lead='Describe an app to your AI chat, paste its answer and it runs. Or write the code yourself.'>
            <Dropdown
                className={styles.starter}
                label='Start from'
                selectedKey={starterId}
                options={[{ key: 'blank', text: 'A list of contacts' }, ...props.demos.map(demo => ({ key: demo.id, text: demo.title }))]}
                onChange={(_event, option) => setStarterId(String(option!.key))} />
        </PageHeader>
        {/* keyed: each starter brings its own runner hooks */}
        <StarterRunner key={starterId} starter={starter} />
    </div>
}

const NO_EXTRAS = () => ({})

const StarterRunner = (props: { starter?: IDemo }) => {
    const { starter } = props
    const extras = (starter?.useRunnerExtras ?? NO_EXTRAS)()
    return <GridExampleRunner
        {...extras}
        seedCode={starter?.files ?? BLANK_FILES}
        dataset={starter?.dataset}
        tabs={starter?.dataset ? ['preview', 'code', 'data'] : ['preview', 'code']}
        editorHeight='640px'
        assistant={{ suggestions: starter?.suggestions ?? SUGGESTIONS, knowledge: starter?.knowledge, isDocked: true }} />
}
