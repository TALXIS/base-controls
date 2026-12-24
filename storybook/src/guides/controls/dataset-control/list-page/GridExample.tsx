import React from 'react'
import { createRowSelectionModule, createSortingModule, DatasetControl, Grid } from '@talxis/frontend'
import { loadRequests } from './requests'
import { ApprovalRibbon } from './ApprovalRibbon'
import { SelectedTotal } from './SelectedTotal'

const gridModules = [createRowSelectionModule({ mode: 'multiple' }), createSortingModule()]

const GridExample = () => <DatasetControl.Root onLoad={loadRequests} height='460px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <ApprovalRibbon />
            <DatasetControl.EditColumns />
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={gridModules} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <SelectedTotal />
        </DatasetControl.Footer.Start>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl.Root>
