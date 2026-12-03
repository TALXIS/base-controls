import React from 'react'
import { ClientSideGrid, DatasetControl, IGrid, Panel } from '@talxis/base-controls'
import { IRecord } from '@talxis/client-libraries'
import { Stack, Text } from '@fluentui/react'
import { loadDeals } from './deals'

const DETAILS = [
    { columnName: 'owner', label: 'Account manager' },
    { columnName: 'stage', label: 'Stage' },
    { columnName: 'value', label: 'Value' },
    { columnName: 'closedate', label: 'Close date' },
]

const GridExample = () => {
    const [openedDeal, setOpenedDeal] = React.useState<IRecord>()

    const onSetup = (grid: IGrid) => {
        grid.hooks.openRecord.add(request => {
            //a handled request is not passed on to the provider
            request.isHandled = true
            setOpenedDeal(request.record)
        })
    }

    return <>
        <DatasetControl onLoad={loadDeals} height='300px'>
            <DatasetControl.Body>
                <ClientSideGrid onSetup={onSetup} enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl>
        <Panel isOpen={!!openedDeal} headerText={openedDeal?.getNamedReference().name} isLightDismiss onDismiss={() => setOpenedDeal(undefined)}>
            <Stack tokens={{ childrenGap: 12 }}>
                {DETAILS.map(detail => <Stack key={detail.columnName}>
                    <Text variant='small'>{detail.label}</Text>
                    <Text>{openedDeal?.getFormattedValue(detail.columnName)}</Text>
                </Stack>)}
            </Stack>
        </Panel>
    </>
}
