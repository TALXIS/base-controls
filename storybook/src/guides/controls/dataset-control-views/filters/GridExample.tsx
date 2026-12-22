import React from 'react'
import { DatasetControl, Grid } from '@talxis/frontend'
import { loadInvoices } from './invoices'
import { InvoiceFilters } from './InvoiceFilters'

const GridExample = () => <DatasetControl.Root onLoad={loadInvoices} height='520px'>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <InvoiceFilters />
        <Grid.ClientSide />
    </DatasetControl.Body>
</DatasetControl.Root>
