import React from 'react'
import { createSortingModule, DatasetControl, Grid } from '@talxis/frontend'
import { loadEmployees } from './employees'
import { saveSearchWithViews, userViews } from './savedViews'

const modules = [userViews]
const gridModules = [createSortingModule()]

const GridExample = () => <DatasetControl.Root onLoad={loadEmployees} modules={modules} onSetup={saveSearchWithViews} height='420px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher>
                <DatasetControl.UserQueries.Root />
            </DatasetControl.ViewSwitcher>
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.EditColumns />
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide modules={gridModules} />
    </DatasetControl.Body>
</DatasetControl.Root>
