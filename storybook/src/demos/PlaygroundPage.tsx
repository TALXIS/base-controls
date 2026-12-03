import React from 'react'
import { Dropdown, ITheme, mergeStyleSets, Text, useTheme } from '@fluentui/react'
import { GridExampleRunner } from '../grid/GridExampleRunner'
import type { IGridExampleFile } from '../grid/GridLivePreview'
import type { IDemo } from './demo'

const getStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        padding: '16px 20px 32px',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        color: theme.semanticColors.bodyText,
    },
    bar: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 12,
    },
    heading: {
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
    },
    title: {
        margin: 0,
        fontSize: 24,
        fontWeight: 600,
    },
    subtitle: {
        color: theme.semanticColors.bodySubtext,
    },
    starter: {
        minWidth: 240,
    },
})

const BLANK_CODE = `import { ClientSideGrid, createEditingModule, createSortingModule, DatasetControl } from '@talxis/base-controls'
import { DataTypes, MemoryDataProvider } from '@talxis/client-libraries'

//three contacts in memory; ask the assistant to turn them into anything
const createProvider = () => new MemoryDataProvider({
    dataSource: [
        { id: '1', name: 'Ada Lovelace', email: 'ada@example.com', city: 'London' },
        { id: '2', name: 'Grace Hopper', email: 'grace@example.com', city: 'New York' },
        { id: '3', name: 'Alan Turing', email: 'alan@example.com', city: 'Manchester' },
    ],
    columns: [
        { name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 180 },
        { name: 'email', displayName: 'Email', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 220 },
        { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
    ],
    metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'contact' },
})

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createProvider() })} height='480px'>
    <DatasetControl.Body>
        <ClientSideGrid modules={[createEditingModule(), createSortingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
`

const BLANK_FILES: IGridExampleFile[] = [{ name: 'GridExample.tsx', code: BLANK_CODE }]

const BLANK_KNOWLEDGE = ['dataset-control', 'grid', 'data-providers', 'extension-model']

const SUGGESTIONS = [
    'Turn this into a CRM: companies with an industry, a revenue column with a total and a status in colour',
    'Add a view switcher with "All contacts" and "London only"',
    'Open a contact in a side panel with a form when its name is clicked',
    'Show the contacts as pins on a map',
    'Build a project plan with a task tree and a Gantt chart',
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
        <div className={styles.bar}>
            <div className={styles.heading}>
                <h1 className={styles.title}>Playground</h1>
                <Text className={styles.subtitle}>Describe an app to the assistant, or write it yourself. Everything runs in your browser.</Text>
            </div>
            <Dropdown
                className={styles.starter}
                label='Start from'
                selectedKey={starterId}
                options={[{ key: 'blank', text: 'A blank list' }, ...props.demos.map(demo => ({ key: demo.id, text: demo.title }))]}
                onChange={(_event, option) => setStarterId(String(option!.key))} />
        </div>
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
        assistant={{ suggestions: starter?.suggestions ?? SUGGESTIONS, knowledge: starter?.knowledge ?? BLANK_KNOWLEDGE }} />
}
