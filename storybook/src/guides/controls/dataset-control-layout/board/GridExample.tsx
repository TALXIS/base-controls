import React from 'react'
import { DocumentCard, DocumentCardDetails, DocumentCardTitle, ITheme, mergeStyleSets, Stack, Text } from '@fluentui/react'
import { ClientSideGrid, DatasetControl, IDatasetControlView, IDatasetControlViewDefinition, IDatasetControlViewsStore, OptionSetRenderer, useDataProvider, useDatasetControl, useDataProviderEvents, useEventEmitter, usePcfContext, useTheme } from '@talxis/base-controls'
import { IDataProvider, IDataProviderEventListeners, IRecord } from '@talxis/base-controls/data'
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
        const columns = TICKET_COLUMNS.map(column => column.name === 'status' ? { name: 'status', grouping: { isGrouped: true } } : { name: column.name })
        return { columns, data: { layout: 'board' } }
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
        minWidth: 0,
        maxWidth: 'none',
    },
    meta: {
        color: theme.semanticColors.bodySubtext,
    },
})

const PRIORITIES = TICKET_COLUMNS.find(column => column.name === 'priority')!.metadata!.OptionSet!

const TicketCard = (props: { ticket: IRecord, className: string, metaClassName: string }) => {
    const priority = PRIORITIES.find(option => option.Value === Number(props.ticket.getValue('priority')))
    return <DocumentCard className={props.className}>
        <DocumentCardDetails>
            <DocumentCardTitle title={props.ticket.getFormattedValue('title') ?? ''} shouldTruncate />
            <Stack tokens={{ childrenGap: 8, padding: '0 16px 12px' }} horizontalAlign='start'>
                <Text variant='small' className={props.metaClassName}>{props.ticket.getFormattedValue('customer')}, {props.ticket.getFormattedValue('assignee')}</Text>
                {priority && <OptionSetRenderer options={[{ label: priority.Label, value: priority.Value, color: priority.Color }]} />}
            </Stack>
        </DocumentCardDetails>
    </DocumentCard>
}

//a lane's tickets come from its group's own provider, loaded once the lane shows
const Lane = (props: { group: IRecord, styles: ReturnType<typeof getStyles> }) => {
    const provider = useDataProvider()
    const { formatting } = usePcfContext()
    const lane = React.useMemo(() => provider.createGroupedRecordDataProvider(props.group), [provider, props.group])
    const [tickets, setTickets] = React.useState(() => lane.getRecords())
    useEventEmitter<IDataProviderEventListeners>(lane, 'onNewDataLoaded', () => setTickets(lane.getRecords()))
    React.useEffect(() => {
        if (!lane.isFirstLoadRequested()) {
            lane.refresh()
        }
    }, [lane])
    const count = formatting.formatInteger(Number(props.group.getValue('status_count')))
    return <div className={props.styles.lane}>
        <Text variant='mediumPlus'>{props.group.getFormattedValue('status_group')} ({count})</Text>
        {tickets.map(ticket => <TicketCard key={ticket.getRecordId()} ticket={ticket} className={props.styles.card} metaClassName={props.styles.meta} />)}
    </div>
}

const Board = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded'])
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    return <div className={styles.board}>
        {provider.getRecords().map(group => <Lane key={group.getRecordId()} group={group} styles={styles} />)}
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
