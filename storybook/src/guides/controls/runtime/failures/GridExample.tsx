import React from 'react'
import { MessageBar, MessageBarType, Stack, Toggle } from '@fluentui/react'
import { Grid, DatasetControl, IGrid } from '@talxis/frontend'
import { createInvoicesProvider } from './invoices'

//stands in for a call to your server
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const GridExample = () => {
    const [isRatesUp, setIsRatesUp] = React.useState(false)
    const [gridStatus, setGridStatus] = React.useState<string>()

    const onGridSetup = (grid: IGrid) => grid.lifecycle.events.addEventListener('onStatusChanged', setGridStatus)

    const loadRates = async () => {
        await wait(500)
        if (!isRatesUp) {
            throw new Error('The exchange rates are not available right now.')
        }
    }

    return <Stack tokens={{ childrenGap: 12 }}>
        <Toggle label='Exchange rates service' inlineLabel onText='Up' offText='Down' checked={isRatesUp} onChange={(_, checked) => setIsRatesUp(!!checked)} />
        {gridStatus === 'failed' && <MessageBar messageBarType={MessageBarType.warning}>No payments today until the rates are back.</MessageBar>}
        <DatasetControl.Root onLoad={async () => ({ provider: createInvoicesProvider() })}>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Grid.ClientSide onSetup={onGridSetup} onLoad={loadRates} />
            </DatasetControl.Body>
            <DatasetControl.Footer>
                <DatasetControl.Footer.End>
                    <DatasetControl.Pagination />
                </DatasetControl.Footer.End>
            </DatasetControl.Footer>
        </DatasetControl.Root>
    </Stack>
}
