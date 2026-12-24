import React from 'react'
import { DatasetControl, Grid, IGrid, Panel } from '@talxis/frontend'
import { IRecord } from '@talxis/frontend/data'
import { loadSuppliers } from './suppliers'
import { SupplierForm } from './SupplierForm'

const GridExample = () => {
    const [supplier, setSupplier] = React.useState<IRecord>()

    const onSetup = (grid: IGrid) => {
        grid.hooks.openRecord.add(request => {
            request.isHandled = true
            setSupplier(request.record)
        })
    }

    const discard = () => {
        supplier?.clearChanges()
        setSupplier(undefined)
    }

    return <>
        <DatasetControl.Root onLoad={loadSuppliers}>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors onSetup={onSetup} />
            </DatasetControl.Body>
        </DatasetControl.Root>
        <Panel isOpen={!!supplier} headerText={supplier?.getNamedReference().name} onDismiss={discard}>
            {supplier && <SupplierForm key={supplier.getRecordId()} supplier={supplier} onSaved={() => setSupplier(undefined)} />}
        </Panel>
    </>
}
