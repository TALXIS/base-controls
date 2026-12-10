import React from 'react'
import { DefaultButton, Icon, Stack, Text, useTheme } from '@fluentui/react'
import { Grid, createSortingModule, DatasetControl, IDatasetControl, IGrid, IRuntime } from '@talxis/base-controls'
import { createProductsProvider } from './products'

interface ILogEntry {
    id: number
    time: number
    source: string
    text: string
}

const ICONS: { [text: string]: string } = { initializing: 'Add', rendering: 'Edit', ready: 'CompletedSolid', destroyed: 'Delete', 'data loaded': 'Download' }

const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const GridExample = () => {
    const theme = useTheme()
    const [entries, setEntries] = React.useState<ILogEntry[]>([])
    const [control, setControl] = React.useState<IDatasetControl>()
    const startRef = React.useRef(0)
    const nextIdRef = React.useRef(0)

    const log = (source: string, text: string) => {
        const entry = { id: nextIdRef.current++, time: Math.round(performance.now() - startRef.current), source, text }
        setEntries(entries => [...entries, entry].slice(-13))
    }

    //the same for every control, as each one is a runtime
    const watch = (source: string, runtime: IRuntime) => {
        log(source, runtime.lifecycle.getStatus())
        runtime.lifecycle.events.addEventListener('onStatusChanged', status => log(source, status))
    }

    const onSetup = (control: IDatasetControl) => {
        startRef.current = performance.now()
        setControl(control)
        watch('Dataset control', control)
        control.ribbon.services.observe('ribbon', ribbon => watch('Ribbon', ribbon))
    }

    const onGridSetup = (grid: IGrid) => {
        watch('Grid', grid)
        grid.events.addEventListener('onDataLoaded', () => log('Grid', 'data loaded'))
    }

    return <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
        <Stack.Item grow styles={{ root: { flex: '1 1 420px', minWidth: 0 } }}>
            <DatasetControl.Root onSetup={onSetup} onLoad={async () => {
                await wait(400)
                return { provider: createProductsProvider() }
            }}>
                <DatasetControl.Header>
                    <DatasetControl.Header.End>
                        <DatasetControl.Ribbon />
                    </DatasetControl.Header.End>
                </DatasetControl.Header>
                <DatasetControl.Body>
                    <Grid.ClientSide enableOptionSetColors modules={[createSortingModule()]} onSetup={onGridSetup} />
                </DatasetControl.Body>
                <DatasetControl.Footer>
                    <DatasetControl.Footer.End>
                        <DatasetControl.Pagination />
                    </DatasetControl.Footer.End>
                </DatasetControl.Footer>
            </DatasetControl.Root>
        </Stack.Item>
        <Stack aria-label='Event log' tokens={{ childrenGap: 6 }} styles={{ root: {
            flex: '1 1 260px', padding: 16, borderRadius: theme.effects.roundedCorner4, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
        } }}>
            <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
                <Text variant='mediumPlus' styles={{ root: { flexGrow: 1, fontWeight: 600 } }}>Event log</Text>
                <DefaultButton text='Reload' iconProps={{ iconName: 'Sync' }} disabled={!control} onClick={() => control!.reload()} />
                <DefaultButton text='Clear' onClick={() => setEntries([])} />
            </Stack>
            {entries.map(entry => <Stack key={entry.id} horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
                <Icon iconName={ICONS[entry.text] ?? 'Info'} styles={{ root: { color: entry.text === 'ready' ? theme.semanticColors.successIcon : theme.palette.themePrimary } }} />
                <Text variant='small' styles={{ root: { flexGrow: 1 } }}><b>{entry.source}</b> {entry.text}</Text>
                <Text variant='small' styles={{ root: { color: theme.palette.neutralSecondary } }}>+{entry.time} ms</Text>
            </Stack>)}
        </Stack>
    </Stack>
}
