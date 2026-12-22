import React from 'react'
import { createFilteringModule, createRowSelectionModule, createSortingModule, DatasetControl, Grid, usePcfContext } from '@talxis/frontend'
import { ILanguage } from './languages'
import { loadOrders } from './orders'

export const OrderList = (props: { language: ILanguage }) => {
    //writes dates and money in the culture App was given
    const { formatting } = usePcfContext()

    return <DatasetControl.Root onLoad={() => loadOrders(props.language, formatting)} height='350px'>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <DatasetControl.Ribbon />
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <Grid.ClientSide enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' }), createSortingModule(), createFilteringModule()]} />
        </DatasetControl.Body>
        <DatasetControl.Footer>
            <DatasetControl.Footer.Start>
                <DatasetControl.PageSizeSwitcher pageSizes={[5, 10]} />
            </DatasetControl.Footer.Start>
            <DatasetControl.Footer.End>
                <DatasetControl.Pagination />
            </DatasetControl.Footer.End>
        </DatasetControl.Footer>
    </DatasetControl.Root>
}
