import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, createCellRangeSelectionModule, createClipboardModule, createEditingModule, DatasetControl, useDataProviderEvents } from '@talxis/base-controls'
import { createRotaProvider, ROTA_DAYS } from './rota'

const HOURS_NEEDED = 120

const PlannedHours = () => {
    const provider = useDataProviderEvents(['onRecordColumnValueChanged'])
    const planned = provider.getRecords().reduce((sum, barista) => sum + ROTA_DAYS.reduce((hours, day) => hours + Number(barista.getValue(day) ?? 0), 0), 0)
    const verdict = planned >= HOURS_NEEDED ? 'the week is covered' : `${HOURS_NEEDED - planned} hours short`
    return <Text>{planned} of the {HOURS_NEEDED} hours the shop needs: {verdict}</Text>
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createRotaProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide
            modules={[createEditingModule(), createCellRangeSelectionModule({ handle: { mode: 'fill' } }), createClipboardModule()]}
        />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <PlannedHours />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
