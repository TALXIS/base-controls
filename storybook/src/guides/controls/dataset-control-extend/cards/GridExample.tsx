import React from 'react'
import { ITheme, mergeStyleSets, Text } from '@fluentui/react'
import { DatasetControl, useDataProviderEvents, useTheme } from '@talxis/base-controls'
import { createTicketsProvider } from './tickets'

const getStyles = (theme: ITheme) => mergeStyleSets({
    cards: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 360px), 1fr))',
        gap: 12,
        padding: '12px 0',
    },
    card: {
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        padding: 12,
        borderRadius: 4,
        border: `1px solid ${theme.semanticColors.bodyDivider}`,
        background: theme.semanticColors.bodyBackground,
    },
    meta: {
        color: theme.semanticColors.bodySubtext,
    },
})

const TicketCards = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded'])
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    return <div className={styles.cards}>
        {provider.getRecords().map(ticket => <div key={ticket.getRecordId()} className={styles.card}>
            <Text variant='mediumPlus'>{ticket.getValue('title')}</Text>
            <Text className={styles.meta}>{ticket.getValue('customer')} · {ticket.getFormattedValue('status')}</Text>
            <Text className={styles.meta}>{ticket.getFormattedValue('priority')} priority, opened {ticket.getFormattedValue('opened')}</Text>
        </div>)}
    </div>
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createTicketsProvider(6) })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <DatasetControl.EmptyState>
            <TicketCards />
        </DatasetControl.EmptyState>
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl>
