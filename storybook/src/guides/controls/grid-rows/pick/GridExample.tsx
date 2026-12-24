import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, createRowSelectionModule, DatasetControl, IGrid, useDataProviderEvents, usePcfContext } from '@talxis/frontend'
import { createClaimsProvider } from './claims'

//a yes or no column holds '1' or '0'
const YES = '1'

const onSetup = (grid: IGrid) => grid.modules.observe('rowSelection', rowSelection => rowSelection.hooks.selectRecords.add((selection, { provider }) => {
    const claims = provider.getRecordsMap()
    selection.recordIds = selection.recordIds.filter(id => claims[id]?.getValue('receipt') === YES)
}))

const PickedClaims = () => {
    const { formatting } = usePcfContext()
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const claims = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id])
    const amount = claims.reduce((sum, claim) => sum + Number(claim.getValue('amount')), 0)
    return <Text>{claims.length === 1 ? '1 claim' : `${claims.length} claims`} to pay, {formatting.formatCurrency(amount, 2)}</Text>
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createClaimsProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <PickedClaims />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
