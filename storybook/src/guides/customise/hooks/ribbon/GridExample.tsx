import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl, DATASET_CONTROL_RIBBON_COMMAND_IDS, IDatasetControl } from '@talxis/base-controls'
import { loadDeals } from './deals'
import { exportCsv } from './exportCsv'

const onSetup = (control: IDatasetControl) => {
    //the ribbon is a part, there only while it is drawn
    control.parts.observe('ribbon', ribbon => ribbon.hooks.commands.add(commands => {
        const refresh = commands.find(command => command.id === DATASET_CONTROL_RIBBON_COMMAND_IDS.refresh)
        if (refresh) {
            refresh.icon = { ...refresh.icon, only: true }
        }
        commands.push({ id: 'export', label: 'Export', icon: { name: 'Download' }, onExecute: () => exportCsv(control.provider, 'deals.csv') })
    }))
}

const GridExample = () => <DatasetControl onLoad={loadDeals} onSetup={onSetup} height='340px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
