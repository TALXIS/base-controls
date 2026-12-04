import React from 'react'
import { ClientSideGrid, DatasetControl, IDatasetControlUiViewSwitcherRenderProps } from '@talxis/base-controls'
import { Pivot, PivotItem } from '@fluentui/react'
import { loadShipments } from './shipments'

const ViewTabs = (props: IDatasetControlUiViewSwitcherRenderProps) => {
    const views = props.groups.flatMap(group => group.commands)
    return <Pivot
        selectedKey={props.selectedKey ?? null}
        onLinkClick={item => views.find(view => view.key === item?.props.itemKey)?.onExecute?.()}>
        {views.map(view => <PivotItem key={view.key} itemKey={view.key} headerText={view.text} headerButtonProps={{ disabled: props.disabled }} />)}
    </Pivot>
}

const GridExample = () => <DatasetControl onLoad={loadShipments} height='330px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher components={{ onRender: props => <ViewTabs {...props} /> }} />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl>
