import React from 'react'
import { ClientSideGrid, DatasetControl, DatasetControlUiPaginationComponents, IDatasetControlUiPaginationComponents } from '@talxis/base-controls'
import { Label } from '@fluentui/react'
import { loadEmployees } from './employees'

const PREVIOUS_AND_NEXT: Partial<IDatasetControlUiPaginationComponents> = {
    onRenderButton: props => props.target === 'first' || props.target === 'last' ? null : DatasetControlUiPaginationComponents.onRenderButton(props),
    onRenderPageCount: () => null,
}

const GridExample = () => <DatasetControl onLoad={loadEmployees} height='250px'>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <Label>Default</Label>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.Start>
        <DatasetControl.Footer.End>
            <Label>Your slots</Label>
            <DatasetControl.Pagination components={PREVIOUS_AND_NEXT} />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl>
