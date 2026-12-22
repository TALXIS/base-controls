import React from 'react'
import { createEditingModule, DatasetControl, Grid, IDatasetControlStore } from '@talxis/frontend'
import { mergeStyleSets } from '@fluentui/react'
import { createFinishedRowsModule, IFinishedRowsParameters } from './finishedRows'
import { isPaid, loadInvoices } from './invoices'
import { isClosed, loadTickets } from './tickets'

const styles = mergeStyleSets({
    page: { display: 'flex', flexWrap: 'wrap', gap: 24 },
    list: { flex: '1 1 420px', minWidth: 0 },
})

const List = (props: { onLoad: () => Promise<IDatasetControlStore>; finished: IFinishedRowsParameters }) => <div className={styles.list}>
    <DatasetControl.Root onLoad={props.onLoad} height='270px'>
        <DatasetControl.Body>
            <Grid.ClientSide enableOptionSetColors modules={[createEditingModule(), createFinishedRowsModule(props.finished)]} />
        </DatasetControl.Body>
    </DatasetControl.Root>
</div>

const GridExample = () => <div className={styles.page}>
    <List onLoad={loadTickets} finished={{ isFinished: isClosed, editableColumns: ['status'] }} />
    <List onLoad={loadInvoices} finished={{ isFinished: isPaid }} />
</div>
