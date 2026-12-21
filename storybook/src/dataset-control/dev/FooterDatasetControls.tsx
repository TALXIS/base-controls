import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, DatasetControl, IDatasetControlViewParameters, PcfContextProvider } from '@talxis/base-controls'
import { loadDeals } from '../dealViews'

const PERMUTATIONS: IDatasetControlViewParameters[] = [
    { enablePageSizeSwitcher: true, enableRecordCount: true, enablePagination: true },
    { enablePageSizeSwitcher: true, enableRecordCount: true, enablePagination: false },
    { enablePageSizeSwitcher: true, enableRecordCount: false, enablePagination: true },
    { enablePageSizeSwitcher: true, enableRecordCount: false, enablePagination: false },
    { enablePageSizeSwitcher: false, enableRecordCount: true, enablePagination: true },
    { enablePageSizeSwitcher: false, enableRecordCount: true, enablePagination: false },
    { enablePageSizeSwitcher: false, enableRecordCount: false, enablePagination: true },
    { enablePageSizeSwitcher: false, enableRecordCount: false, enablePagination: false },
]

const getTitle = (parameters: IDatasetControlViewParameters) => [
    parameters.enablePageSizeSwitcher && 'Page size switcher',
    parameters.enableRecordCount && 'Record count',
    parameters.enablePagination && 'Pagination',
].filter(Boolean).join(' + ') || 'No footer'

const onLoad = async () => {
    const store = await loadDeals(120)
    store.provider.getPaging().setPageSize(25)
    return store
}

/** One DatasetControl per combination of the footer's flags. */
export const FooterDatasetControls = () => <PcfContextProvider>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(600px, 100%), 1fr))', gap: 32 }}>
        {PERMUTATIONS.map(parameters => {
            const title = getTitle(parameters)
            const isFooterStartShown = parameters.enablePageSizeSwitcher || parameters.enableRecordCount
            return <section key={title} style={{ minWidth: 0 }}>
                <Text variant='mediumPlus' block style={{ marginBottom: 8, fontWeight: 600 }}>{title}</Text>
                <DatasetControl.Root stateKey={`footer-${title}`} onLoad={onLoad} height='300px'>
                    <DatasetControl.Body>
                        <Grid.ClientSide stateKey='grid' />
                    </DatasetControl.Body>
                    {(isFooterStartShown || parameters.enablePagination) && <DatasetControl.Footer>
                        {isFooterStartShown && <DatasetControl.Footer.Start>
                            <DatasetControl.PageSizeSwitcher enablePageSizeChange={!!parameters.enablePageSizeSwitcher} enableRecordCount={!!parameters.enableRecordCount} />
                        </DatasetControl.Footer.Start>}
                        {parameters.enablePagination && <DatasetControl.Footer.End>
                            <DatasetControl.Pagination />
                        </DatasetControl.Footer.End>}
                    </DatasetControl.Footer>}
                </DatasetControl.Root>
            </section>
        })}
    </div>
</PcfContextProvider>
