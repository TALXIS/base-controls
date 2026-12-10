import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, DatasetControl, IDatasetControl, IRibbonCommand } from '@talxis/base-controls'
import { createInvoicesProvider } from './invoices'

const GridExample = () => {
    const [exported, setExported] = React.useState('')

    const createExportCommand = (control: IDatasetControl): IRibbonCommand => ({
        id: 'export',
        label: 'Export to CSV',
        icon: { name: 'ExcelDocument' },
        onExecute: () => {
            const lines = control.provider.getRecords().map(invoice => [invoice.getValue('number'), invoice.getValue('customer'), invoice.getValue('amount')].join(','))
            setExported(['Invoice,Customer,Amount', ...lines].join('\n'))
        },
    })

    //the ribbon is a new part on every load
    const onSetup = (control: IDatasetControl) => control.parts.observe('ribbon', ribbon => ribbon.hooks.commands.add(commands => {
        commands.push(createExportCommand(control))
    }))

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
        {exported && <pre><Text>{exported}</Text></pre>}
    </div>
}
