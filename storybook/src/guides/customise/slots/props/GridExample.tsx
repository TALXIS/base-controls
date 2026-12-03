import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl, IRibbonComponents, RibbonUiCommandBarComponents } from '@talxis/base-controls'
import { loadStores } from './stores'

const ICONS_ONLY: IRibbonComponents = {
    commandBar: {
        onRender: props => RibbonUiCommandBarComponents.onRender({ ...props, commands: props.commands.map(command => ({ ...command, iconOnly: true })) }),
    },
}

const GridExample = () => <DatasetControl onLoad={loadStores} height='390px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon components={ICONS_ONLY} />
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
