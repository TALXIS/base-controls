import React from 'react'
import { ChoiceGroup } from '@fluentui/react'
import { Grid, createRowSelectionModule, DatasetControl, IDatasetControlViewsStore, useDataProvider } from '@talxis/frontend'
import { IDataProvider } from '@talxis/frontend/data'
import { createTicketsProvider } from './tickets'
import { getView, VIEWS } from './views'

const WIDTHS = [
    { key: '380px', text: 'Phone' },
    { key: '700px', text: 'Tablet' },
    { key: '100%', text: 'Full width' },
]

const downloadCsv = (provider: IDataProvider) => {
    const columns = provider.getColumns().filter(column => !column.isHidden)
    const lines = [
        columns.map(column => column.displayName).join(','),
        ...provider.getRecords().map(record => columns.map(column => `"${(record.getFormattedValue(column.name) ?? '').replace(/"/g, '""')}"`).join(',')),
    ]
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv' }))
    link.download = 'tickets.csv'
    link.click()
}

const ExportButton = () => {
    const provider = useDataProvider()
    return <DatasetControl.Ui.Header.Button text='Export' iconName='Download' onClick={() => downloadCsv(provider)} />
}

const loadTickets = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createTicketsProvider(10),
    getViews: async () => VIEWS,
    getView,
})

const GridExample = () => {
    const [width, setWidth] = React.useState('380px')
    return <>
        <ChoiceGroup label='Width of the list' selectedKey={width} options={WIDTHS} onChange={(_, option) => setWidth(option!.key)} styles={{ flexContainer: { display: 'flex', gap: 16 } }} />
        <div style={{ width, maxWidth: '100%', paddingTop: 12 }}>
            <DatasetControl.Root onLoad={loadTickets}>
                <DatasetControl.Header>
                    <DatasetControl.Header.Start>
                        <DatasetControl.ViewSwitcher />
                    </DatasetControl.Header.Start>
                    <DatasetControl.Header.End>
                        <DatasetControl.Ribbon />
                        <ExportButton />
                        <DatasetControl.EditColumns />
                        <DatasetControl.QuickFind />
                    </DatasetControl.Header.End>
                </DatasetControl.Header>
                <DatasetControl.Body>
                    <Grid.ClientSide enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' })]} />
                </DatasetControl.Body>
                <DatasetControl.Footer>
                    <DatasetControl.Footer.Start>
                        <DatasetControl.PageSizeSwitcher pageSizes={[10, 25]} />
                    </DatasetControl.Footer.Start>
                    <DatasetControl.Footer.End>
                        <DatasetControl.Pagination />
                    </DatasetControl.Footer.End>
                </DatasetControl.Footer>
            </DatasetControl.Root>
        </div>
    </>
}
