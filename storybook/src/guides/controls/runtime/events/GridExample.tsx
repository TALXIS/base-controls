import React from 'react'
import { DefaultButton, Stack, Text } from '@fluentui/react'
import { ClientSideGrid, createSortingModule, DatasetControl, IDatasetControl, IGrid, IRuntime } from '@talxis/base-controls'
import { createShipmentsProvider } from './shipments'

interface ILogEntry {
    id: number
    time: number
    source: string
    text: string
}

const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const GridExample = () => {
    const [entries, setEntries] = React.useState<ILogEntry[]>([])
    const [control, setControl] = React.useState<IDatasetControl>()
    const startRef = React.useRef(0)
    const nextIdRef = React.useRef(0)

    const log = (source: string, text: string) => {
        const entry = { id: nextIdRef.current++, time: Math.round(performance.now() - startRef.current), source, text }
        setEntries(entries => [...entries, entry].slice(-16))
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
        control.parts.observe('ribbon', ribbon => watch('Ribbon', ribbon))
    }

    const onGridSetup = (grid: IGrid) => {
        watch('Grid', grid)
        grid.events.addEventListener('onDataLoaded', () => log('Grid', 'data loaded'))
    }

    return <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
        <Stack.Item grow styles={{ root: { flex: '1 1 420px', minWidth: 0 } }}>
            <DatasetControl onSetup={onSetup} onLoad={async () => {
                await wait(400)
                return { provider: createShipmentsProvider(5) }
            }}>
                <DatasetControl.Header>
                    <DatasetControl.Header.End>
                        <DatasetControl.Ribbon />
                    </DatasetControl.Header.End>
                </DatasetControl.Header>
                <DatasetControl.Body>
                    <ClientSideGrid enableOptionSetColors modules={[createSortingModule()]} onSetup={onGridSetup} />
                </DatasetControl.Body>
                <DatasetControl.Footer>
                    <DatasetControl.Footer.End>
                        <DatasetControl.Pagination />
                    </DatasetControl.Footer.End>
                </DatasetControl.Footer>
            </DatasetControl>
        </Stack.Item>
        <Stack tokens={{ childrenGap: 4 }} styles={{ root: { flex: '1 1 240px' } }}>
            <Stack horizontal wrap tokens={{ childrenGap: 8 }}>
                <DefaultButton text='Reload' iconProps={{ iconName: 'Sync' }} disabled={!control} onClick={() => control!.reload()} />
                <DefaultButton text='Clear' onClick={() => setEntries([])} />
            </Stack>
            {entries.map(entry => <Text key={entry.id} variant='small'>
                <b>{entry.source}</b> {entry.text} <span style={{ opacity: 0.6 }}>+{entry.time} ms</span>
            </Text>)}
        </Stack>
    </Stack>
}
