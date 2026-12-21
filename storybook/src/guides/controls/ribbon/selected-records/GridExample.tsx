import React from 'react'
import { Grid, createRowSelectionModule, DatasetControl, IRibbon, IRibbonCommand, useDataProvider } from '@talxis/base-controls'
import { IRecord } from '@talxis/base-controls/data'
import { createInvoicesProvider, DRAFT, PAID, SENT } from './invoices'

//DatasetControl.Ribbon loads its commands again whenever the selection changes
const InvoicesRibbon = () => {
    const provider = useDataProvider()

    const loadCommands = (ribbon: IRibbon): IRibbonCommand[] => {
        const selected = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id])
        const drafts = selected.filter(invoice => Number(invoice.getValue('status')) === DRAFT)
        const sent = selected.filter(invoice => Number(invoice.getValue('status')) === SENT)

        const setStatus = async (invoices: IRecord[], status: number) => {
            invoices.forEach(invoice => invoice.setValue('status', status))
            await provider.save(invoices)
            await ribbon.reload()
        }

        const commands: IRibbonCommand[] = []
        if (drafts.length > 0) {
            commands.push({ id: 'send', label: drafts.length === 1 ? 'Send 1 invoice' : `Send ${drafts.length} invoices`, icon: { name: 'Send' }, onExecute: () => setStatus(drafts, SENT) })
        }
        if (sent.length > 0) {
            commands.push({ id: 'paid', label: `Mark ${sent.length} as paid`, icon: { name: 'Money' }, onExecute: () => setStatus(sent, PAID) })
        }
        return commands
    }

    return <DatasetControl.Ribbon onLoad={loadCommands} />
}

const loadInvoices = async () => {
    const provider = createInvoicesProvider()
    provider.setSelectedRecordIds(['i1', 'i2'])
    return { provider }
}

const GridExample = () => <DatasetControl.Root onLoad={loadInvoices}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <InvoicesRibbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
</DatasetControl.Root>
