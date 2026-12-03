import React from 'react'
import dayjs from 'dayjs'
import { ClientSideGrid, DatasetControl, IGrid } from '@talxis/base-controls'
import { IRecord } from '@talxis/client-libraries'
import { isClosed, loadDeals, WON } from './deals'

const isOverdue = (deal: IRecord) => !isClosed(deal) && dayjs(deal.getValue('closedate')).isBefore(dayjs().startOf('day'))

const onSetup = (grid: IGrid) => {
    grid.services.get('cells').hooks.theme.add((builder, { record, columnName, row }) => {
        if (row !== 'record') {
            return
        }
        if (Number(record.getValue('stage')) === WON) {
            builder.tint('#107c10')
        }
        if (columnName === 'closedate' && isOverdue(record)) {
            builder.tint('#d13438', 'strong')
        }
    })
}

const GridExample = () => <DatasetControl onLoad={loadDeals} height='300px'>
    <DatasetControl.Body>
        <ClientSideGrid onSetup={onSetup} enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl>
