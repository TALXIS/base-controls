import React from 'react'
import { DefaultButton, Stack, Text, Toggle } from '@fluentui/react'
import { ClientSideGrid, DatasetControl, IDatasetControl, IGrid, IRuntime } from '@talxis/base-controls'
import { createShipmentsProvider } from './shipments'

//stands in for calls to your servers
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const getStatus = (runtime?: IRuntime) => runtime?.lifecycle.getStatus() ?? 'not drawn'

const GridExample = () => {
    const [isShipmentsUp, setIsShipmentsUp] = React.useState(true)
    const [isTrackingUp, setIsTrackingUp] = React.useState(true)
    const [control, setControl] = React.useState<IDatasetControl>()
    const [grid, setGrid] = React.useState<IGrid>()
    const [, setRevision] = React.useState(0)
    const rerender = () => setRevision(revision => revision + 1)

    const onSetup = (control: IDatasetControl) => {
        setControl(control)
        setGrid(undefined)
        control.lifecycle.events.addEventListener('onStatusChanged', rerender)
    }

    const onGridSetup = (grid: IGrid) => {
        setGrid(grid)
        grid.lifecycle.events.addEventListener('onStatusChanged', rerender)
    }

    const loadShipments = async () => {
        await wait(500)
        if (!isShipmentsUp) {
            throw new Error('The shipments service did not answer.')
        }
        return { provider: createShipmentsProvider(5) }
    }

    const loadTracking = async () => {
        await wait(300)
        if (!isTrackingUp) {
            throw new Error('Tracking is not available right now.')
        }
    }

    return <Stack tokens={{ childrenGap: 12 }}>
        <Stack horizontal wrap verticalAlign='center' tokens={{ childrenGap: 16 }}>
            <Toggle label='Shipments service' inlineLabel onText='Up' offText='Down' checked={isShipmentsUp} onChange={(_, checked) => setIsShipmentsUp(!!checked)} />
            <Toggle label='Tracking service' inlineLabel onText='Up' offText='Down' checked={isTrackingUp} onChange={(_, checked) => setIsTrackingUp(!!checked)} />
            <DefaultButton text='Reload' iconProps={{ iconName: 'Sync' }} disabled={!control} onClick={() => control!.reload()} />
        </Stack>
        <Text>Dataset control: <b>{getStatus(control)}</b>. Grid: <b>{getStatus(grid)}</b>.</Text>
        <DatasetControl onSetup={onSetup} onLoad={loadShipments}>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <ClientSideGrid enableOptionSetColors onSetup={onGridSetup} onLoad={loadTracking} />
            </DatasetControl.Body>
            <DatasetControl.Footer>
                <DatasetControl.Footer.End>
                    <DatasetControl.Pagination />
                </DatasetControl.Footer.End>
            </DatasetControl.Footer>
        </DatasetControl>
    </Stack>
}
