import React from 'react'
import { Text } from '@fluentui/react'
import { DatasetControl, Grid, useDataProviderEvents } from '@talxis/frontend'
import { IRecord } from '@talxis/frontend/data'
import { loadOrders } from './data'

const OrdersOf = (props: { customer: IRecord }) => <DatasetControl.Root onLoad={() => loadOrders(props.customer)} height='365px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <Text variant='mediumPlus'>Orders from {props.customer.getFormattedValue('name')}</Text>
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <DatasetControl.PageSizeSwitcher enablePageSizeChange={false} />
        </DatasetControl.Footer.Start>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl.Root>

/** The orders of the customer picked in the list around it. */
export const Orders = () => {
    const customers = useDataProviderEvents(['onRecordsSelected'])
    const customer = customers.getRecordsMap()[customers.getSelectedRecordIds()[0]]
    if (!customer) {
        return <Text>Pick a customer to see its orders.</Text>
    }
    //a new key loads the list of the next customer
    return <OrdersOf key={customer.getRecordId()} customer={customer} />
}
