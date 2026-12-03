import React from 'react'
import { ClientSideGrid, createFilteringModule, createRowSelectionModule, createSortingModule, CZECH_LABELS, DatasetControl, LabelsProvider, PcfContextProvider, usePcfContext } from '@talxis/base-controls'
import { loadStores } from './stores'

const Stores = () => {
    //dates and numbers follow the culture of the PCF context
    const { formatting } = usePcfContext()

    return <DatasetControl onLoad={() => loadStores(formatting)} height='420px'>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <DatasetControl.Ribbon />
                <DatasetControl.EditColumns />
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <ClientSideGrid enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' }), createSortingModule(), createFilteringModule()]} />
        </DatasetControl.Body>
        <DatasetControl.Footer>
            <DatasetControl.Footer.Start>
                <DatasetControl.PageSizeSwitcher />
            </DatasetControl.Footer.Start>
            <DatasetControl.Footer.End>
                <DatasetControl.Pagination />
            </DatasetControl.Footer.End>
        </DatasetControl.Footer>
    </DatasetControl>
}

const GridExample = () => <PcfContextProvider userSettings={{ lcid: 1029, formatInfoCultureName: 'cs-CZ' }}>
    <LabelsProvider labels={CZECH_LABELS}>
        <Stores />
    </LabelsProvider>
</PcfContextProvider>
