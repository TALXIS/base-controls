import React from 'react'
import { TextField } from '@fluentui/react'
import { Grid, DatasetControl, IDatasetControl, IRibbonCommand } from '@talxis/frontend'
import { createInvoicesProvider } from './invoices'

const GridExample = () => {
    const [csv, setCsv] = React.useState('')

    const createExportCommand = (control: IDatasetControl): IRibbonCommand => ({
        id: 'export',
        label: 'Export to CSV',
        icon: { name: 'ExcelDocument' },
        onExecute: () => {
            const lines = control.provider.getRecords().map(invoice => [invoice.getValue('number'), invoice.getValue('customer'), invoice.getValue('amount')].join(','))
            setCsv(['Invoice,Customer,Amount', ...lines].join('\n'))
        },
    })

    const onSetup = (control: IDatasetControl) => control.ribbon.hooks.commands.add(commands => {
        commands.push(createExportCommand(control))
    })

    return <div>
        <DatasetControl.Root onLoad={async () => ({ provider: createInvoicesProvider() })} onSetup={onSetup}>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.Ribbon />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl.Root>
        {csv && <TextField label='invoices.csv' value={csv} multiline readOnly autoAdjustHeight />}
    </div>
}
