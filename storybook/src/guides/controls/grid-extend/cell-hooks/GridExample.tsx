import React from 'react'
import dayjs from 'dayjs'
import { ClientSideGrid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { IRecord } from '@talxis/client-libraries'
import { createDealsProvider } from './deals'

const NEGOTIATE = 3
const WON = 4
const LOST = 5

const isOpen = (deal: IRecord) => ![WON, LOST].includes(Number(deal.getValue('stage')))

const onSetup = (grid: IGrid) => {
    const cells = grid.services.get('cells')
    const fields = grid.services.get('fields')
    cells.hooks.theme.add((builder, { record, columnName }) => {
        if (columnName === 'closedate' && isOpen(record) && dayjs(record.getValue('closedate')).isBefore(dayjs(), 'day')) {
            builder.tint('#d13438')
        }
    })
    cells.hooks.commands.add((result, { record, columnName }) => {
        if (columnName === 'stage' && Number(record.getValue('stage')) === NEGOTIATE) {
            result.commands.push({
                key: 'win',
                text: 'Mark as won',
                iconName: 'Trophy2',
                iconOnly: true,
                title: 'Mark as won',
                onExecute: () => {
                    fields.get(record, 'probability').setValue(100)
                    fields.get(record, 'stage').setValue(WON)
                },
            })
        }
    })
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors onSetup={onSetup} modules={[createEditingModule({ enableAutoSave: true })]} />
    </DatasetControl.Body>
</DatasetControl>
