import React from 'react'
import { ITheme, mergeStyleSets, Text } from '@fluentui/react'
import { ClientSideGrid, DatasetControl, IDatasetControlView, IDatasetControlViewDefinition, IDatasetControlViewsStore, OptionSetRenderer, useDatasetControl, useDataProviderEvents, useTheme } from '@talxis/base-controls'
import { IDataProvider, IRecord } from '@talxis/client-libraries'
import { createTicketsProvider, TICKET_COLUMNS } from './tickets'

interface ITicketViewData {
    layout: 'board' | 'grid'
}

const VIEWS: IDatasetControlView[] = [
    { id: 'board', name: 'Board by status' },
    { id: 'all', name: 'All tickets' },
]

const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition<ITicketViewData>> => {
    if (viewId === 'board') {
        provider.setSorting([{ name: 'priority', sortDirection: 0 }])
        return { columns: TICKET_COLUMNS.map(column => ({ name: column.name })), data: { layout: 'board' } }
    }
    return { columns: TICKET_COLUMNS.map(column => ({ name: column.name })), data: { layout: 'grid' } }
}

const loadTickets = async (): Promise<IDatasetControlViewsStore<ITicketViewData>> => ({
    provider: createTicketsProvider(),
    getViews: async () => VIEWS,
    getView,
})

const getStyles = (theme: ITheme) => mergeStyleSets({
    board: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 12,
        padding: '12px 0',
    },
    lane: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        padding: 8,
        borderRadius: 4,
        background: theme.palette.neutralLighter,
    },
    card: {
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        padding: 10,
        borderRadius: 4,
        background: theme.semanticColors.bodyBackground,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
    },
    meta: {
        color: theme.semanticColors.bodySubtext,
    },
})

const STATUSES = TICKET_COLUMNS.find(column => column.name === 'status')!.metadata!.OptionSet!
const PRIORITIES = TICKET_COLUMNS.find(column => column.name === 'priority')!.metadata!.OptionSet!

const TicketCard = (props: { ticket: IRecord, className: string, metaClassName: string }) => {
    const priority = PRIORITIES.find(option => option.Value === Number(props.ticket.getValue('priority')))
    return <div className={props.className}>
        <Text>{props.ticket.getValue('title')}</Text>
        <Text variant='small' className={props.metaClassName}>{props.ticket.getValue('customer')} · {props.ticket.getValue('assignee')}</Text>
        {priority && <OptionSetRenderer options={[{ label: priority.Label, value: priority.Value, color: priority.Color }]} />}
    </div>
}

const Board = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded'])
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    return <div className={styles.board}>
        {STATUSES.map(status => {
            const tickets = provider.getRecords().filter(ticket => Number(ticket.getValue('status')) === status.Value)
            return <div key={status.Value} className={styles.lane}>
                <Text variant='mediumPlus'>{status.Label} ({tickets.length})</Text>
                {tickets.map(ticket => <TicketCard key={ticket.getRecordId()} ticket={ticket} className={styles.card} metaClassName={styles.meta} />)}
            </div>
        })}
    </div>
}

const Tickets = () => {
    const layout = useDatasetControl<ITicketViewData>().getView()?.data?.layout
    if (layout === 'board') {
        return <DatasetControl.EmptyState>
            <Board />
        </DatasetControl.EmptyState>
    }
    return <ClientSideGrid enableOptionSetColors />
}

const GridExample = () => <DatasetControl onLoad={loadTickets}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Tickets />
    </DatasetControl.Body>
</DatasetControl>
