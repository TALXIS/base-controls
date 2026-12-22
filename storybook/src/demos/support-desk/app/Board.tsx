import React from 'react'
import { Field, useDataProviderEvents, useDatasetControl, useTheme } from '@talxis/frontend'
import type { ITheme } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'
import { mergeStyleSets } from '@fluentui/react'
import { TicketCard } from './TicketCard'

const getBoardStyles = (theme: ITheme) => mergeStyleSets({
    board: { display: 'flex', flexGrow: 1, minHeight: 0, gap: 12, overflow: 'auto' },
    lane: { flex: '1 0 240px', height: 'max-content', minHeight: '100%', boxSizing: 'border-box', borderRadius: 8, backgroundColor: theme.palette.neutralLighterAlt },
    header: { padding: '12px 12px 4px' },
    cards: { display: 'flex', flexDirection: 'column', gap: 8, padding: 8 },
})

const MOVE_MESSAGE = 'move'

interface IBoardProps {
    /** An option set column; each of its options is a lane. */
    laneColumn: string
    onOpen: (record: IRecord) => void
}

export const Board = (props: IBoardProps) => {
    const { notifications } = useDatasetControl()
    //draws again when the records load, change or are saved
    const provider = useDataProviderEvents(['onNewDataLoaded', 'onRecordColumnValueChanged', 'onAfterRecordSaved'])
    const theme = useTheme()
    const styles = React.useMemo(() => getBoardStyles(theme), [theme])
    const lanes = provider.getColumnsMap()[props.laneColumn].metadata?.OptionSet ?? []

    const move = async (record: IRecord, lane: number) => {
        if (Number(record.getValue(props.laneColumn)) === lane) {
            return
        }
        notifications.remove(MOVE_MESSAGE)
        record.setValue(props.laneColumn, lane)
        const { success, errors = [] } = await record.save()
        if (!success) {
            //a refused card goes back to its lane
            record.clearChanges()
            notifications.add({ id: MOVE_MESSAGE, level: 'ERROR', text: errors.map(error => error.message).join(' '), onDismiss: () => notifications.remove(MOVE_MESSAGE) })
        }
    }

    const open = (record: IRecord) => {
        notifications.remove(MOVE_MESSAGE)
        props.onOpen(record)
    }

    return <div className={styles.board}>
        {lanes.map(lane => {
            const records = provider.getRecords().filter(record => Number(record.getValue(props.laneColumn)) === lane.Value)
            return <section key={lane.Value} className={styles.lane} aria-label={lane.Label} data-lane={lane.Value}>
                <div className={styles.header}><Field.OptionSet label={`${lane.Label} (${records.length})`} color={lane.Color} /></div>
                <div className={styles.cards}>
                    {records.map(record => <TicketCard
                        key={record.getRecordId()}
                        ticket={record}
                        lanes={lanes.filter(other => other !== lane)}
                        onOpen={() => open(record)}
                        onMove={value => { move(record, value) }} />)}
                </div>
            </section>
        })}
    </div>
}
