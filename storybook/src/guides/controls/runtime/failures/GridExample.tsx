import React from 'react'
import { DefaultButton, Icon, Stack, Text, Toggle, useTheme } from '@fluentui/react'
import { ClientSideGrid, DatasetControl, IDatasetControl, IGrid, IRuntime } from '@talxis/base-controls'
import { createInvoicesProvider } from './invoices'

//stands in for calls to your servers
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const Status = (props: { name: string; runtime?: IRuntime }) => {
    const theme = useTheme()
    const status = props.runtime?.lifecycle.getStatus() ?? 'not drawn'
    const color = status === 'ready' ? theme.semanticColors.successIcon : status === 'failed' ? theme.semanticColors.errorIcon : theme.palette.neutralSecondary
    return <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 6 }}>
        <Icon iconName={status === 'ready' ? 'CompletedSolid' : status === 'failed' ? 'StatusErrorFull' : 'CircleRing'} styles={{ root: { color } }} />
        <Text>{props.name}: <b>{status}</b></Text>
    </Stack>
}

const GridExample = () => {
    const [isInvoicesUp, setIsInvoicesUp] = React.useState(true)
    const [isRatesUp, setIsRatesUp] = React.useState(false)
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

    const loadInvoices = async () => {
        await wait(500)
        if (!isInvoicesUp) {
            throw new Error('The invoice service did not answer.')
        }
        return { provider: createInvoicesProvider() }
    }

    const loadRates = async () => {
        await wait(300)
        if (!isRatesUp) {
            throw new Error('Exchange rates are not available right now.')
        }
    }

    return <Stack tokens={{ childrenGap: 12 }}>
        <Stack horizontal wrap verticalAlign='center' tokens={{ childrenGap: 24 }}>
            <Toggle label='Invoice service' inlineLabel onText='Up' offText='Down' checked={isInvoicesUp} onChange={(_, checked) => setIsInvoicesUp(!!checked)} styles={{ root: { margin: 0 } }} />
            <Toggle label='Exchange rates' inlineLabel onText='Up' offText='Down' checked={isRatesUp} onChange={(_, checked) => setIsRatesUp(!!checked)} styles={{ root: { margin: 0 } }} />
            <DefaultButton text='Reload' iconProps={{ iconName: 'Sync' }} disabled={!control} onClick={() => control!.reload()} />
        </Stack>
        <Stack horizontal wrap tokens={{ childrenGap: 24 }}>
            <Status name='Dataset control' runtime={control} />
            <Status name='Grid' runtime={grid} />
        </Stack>
        <DatasetControl onSetup={onSetup} onLoad={loadInvoices}>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <ClientSideGrid onSetup={onGridSetup} onLoad={loadRates} />
            </DatasetControl.Body>
            <DatasetControl.Footer>
                <DatasetControl.Footer.End>
                    <DatasetControl.Pagination />
                </DatasetControl.Footer.End>
            </DatasetControl.Footer>
        </DatasetControl>
    </Stack>
}
