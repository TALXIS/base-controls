import React from 'react'
import { createSortingModule, DatasetControl, Grid, Panel, useDatasetControl } from '@talxis/frontend'
import type { IGrid } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'
import { PanelType } from '@fluentui/react'
import { Board } from './Board'
import { TicketForm } from './TicketForm'
import { loadTickets } from './views'
import type { ITicketViewData } from './views'

const gridModules = [createSortingModule()]

//the board or the list, as the view says
const Tickets = (props: { onOpen: (ticket: IRecord) => void }) => {
    const isList = useDatasetControl<ITicketViewData>().getView()?.data?.ui === 'list'

    const onSetup = (grid: IGrid) => {
        grid.hooks.openRecord.add(request => {
            request.isHandled = true
            props.onOpen(request.record)
        })
    }

    return isList
        ? <Grid.ClientSide enableOptionSetColors modules={gridModules} onSetup={onSetup} />
        : <Board laneColumn='status' onOpen={props.onOpen} />
}

export const GridExample = () => {
    const [opened, setOpened] = React.useState<IRecord>()

    const close = () => {
        opened?.clearChanges()
        setOpened(undefined)
    }

    return <>
        <DatasetControl.Root onLoad={loadTickets} height='560px'>
            <DatasetControl.Header>
                <DatasetControl.Header.Start>
                    <DatasetControl.ViewSwitcher />
                </DatasetControl.Header.Start>
                <DatasetControl.Header.End>
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            {/* why a card went back */}
            <DatasetControl.Notifications />
            <DatasetControl.Body>
                <Tickets onOpen={setOpened} />
            </DatasetControl.Body>
        </DatasetControl.Root>
        <Panel isOpen={!!opened} type={PanelType.medium} headerText={opened?.getNamedReference().name} onDismiss={close}>
            {opened && <TicketForm key={opened.getRecordId()} ticket={opened} />}
        </Panel>
    </>
}
