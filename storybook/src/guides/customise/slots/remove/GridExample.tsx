import React from 'react'
import { Grid, DatasetControl } from '@talxis/base-controls'
import { Label } from '@fluentui/react'
import { loadEmployees } from './employees'

const PREVIOUS_AND_NEXT: React.ComponentProps<typeof DatasetControl.Pagination>['components'] = {
    onRenderButton: props => props.target === 'first' || props.target === 'last' ? null : <DatasetControl.Ui.Pagination.Button {...props} />,
    onRenderPageCount: () => null,
}

const GridExample = () => <DatasetControl.Root onLoad={loadEmployees} height='250px'>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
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
</DatasetControl.Root>
