import React from 'react'
import { ClientSideGrid, DatasetControl, DatasetControlUiPaginationComponents, IDatasetControlUiPaginationComponents } from '@talxis/base-controls'
import { loadStores } from './stores'

const PREVIOUS_AND_NEXT: Partial<IDatasetControlUiPaginationComponents> = {
    onRenderButton: props => props.target === 'first' || props.target === 'last' ? null : DatasetControlUiPaginationComponents.onRenderButton(props),
    onRenderPageCount: () => null,
}

const GridExample = () => <DatasetControl onLoad={loadStores} height='260px'>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination components={PREVIOUS_AND_NEXT} />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl>
