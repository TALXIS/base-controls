import React from 'react'
import { ClientSideGrid, createRowSelectionModule, DatasetControl, DATASET_CONTROL_RIBBON_COMMAND_IDS, IDatasetControl } from '@talxis/base-controls'
import { loadTasks, markDone } from './tasks'

const onSetup = (control: IDatasetControl) => {
    //the ribbon is a part, there only while it is drawn
    control.parts.observe('ribbon', ribbon => ribbon.hooks.commands.add(commands => {
        const refresh = commands.find(command => command.id === DATASET_CONTROL_RIBBON_COMMAND_IDS.refresh)
        if (refresh) {
            refresh.icon = { ...refresh.icon, only: true }
        }
        const count = control.provider.getSelectedRecordIds().length
        if (count > 0) {
            commands.push({ id: 'done', label: `Mark ${count} done`, icon: { name: 'CheckMark' }, onExecute: () => markDone(control.provider) })
        }
    }))
}

const GridExample = () => <DatasetControl onLoad={loadTasks} onSetup={onSetup} height='300px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
</DatasetControl>
