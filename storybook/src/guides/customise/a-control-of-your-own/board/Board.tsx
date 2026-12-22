import React from 'react'
import { Field, ITheme, useDataProviderEvents, useTheme } from '@talxis/frontend'
import { IRecord } from '@talxis/frontend/data'
import { mergeStyleSets } from '@fluentui/react'
import { BoardCard } from './BoardCard'

const getStyles = (theme: ITheme) => mergeStyleSets({
    board: { display: 'flex', flex: 1, minHeight: 0, gap: 12, overflowX: 'auto' },
    lane: { flex: '1 0 240px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 8, padding: 12, borderRadius: 8, background: theme.palette.neutralLighterAlt },
})

/** A lane per option of a column, and a card per record. */
export const Board = (props: { laneColumn: string }) => {
    //draws again when the records load, change or are saved
    const provider = useDataProviderEvents(['onNewDataLoaded', 'onRecordColumnValueChanged', 'onAfterRecordSaved'])
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const lanes = provider.getColumnsMap()[props.laneColumn].metadata?.OptionSet ?? []

    const move = (record: IRecord, lane: number) => {
        record.setValue(props.laneColumn, lane)
        record.save()
    }

    return <div className={styles.board}>
        {lanes.map((lane, index) => {
            const records = provider.getRecords().filter(record => Number(record.getValue(props.laneColumn)) === lane.Value)
            return <section key={lane.Value} className={styles.lane} aria-label={lane.Label} data-lane={lane.Value}>
                <div><Field.OptionSet label={`${lane.Label} (${records.length})`} color={lane.Color} /></div>
                {records.map(record => <BoardCard
                    key={record.getRecordId()}
                    record={record}
                    onDrop={value => move(record, value)}
                    onMoveOn={lanes[index + 1] && (() => move(record, lanes[index + 1].Value))} />)}
            </section>
        })}
    </div>
}
