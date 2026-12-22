import React from 'react'
import { ProgressIndicator } from '@fluentui/react'
import { useDataProviderEvents } from '@talxis/frontend'
import { DONE } from './visits'

export const DayProgress = () => {
    const visits = useDataProviderEvents(['onNewDataLoaded', 'onRecordColumnValueChanged']).getRecords()
    const done = visits.filter(visit => Number(visit.getValue('status')) === DONE).length
    return <ProgressIndicator label={`${done} of ${visits.length} visits done`} percentComplete={done / visits.length} barHeight={6} />
}
