import React from 'react'
import { Text } from '@fluentui/react'
import { DatasetControl, Map, useMapRecords } from '@talxis/frontend'
import { loadCustomers } from './customers'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const CustomerCount = () => {
    const count = useMapRecords().length
    return <Text block styles={{ root: { paddingTop: 8 } }}>{count === 1 ? '1 customer' : `${count} customers`} on the map</Text>
}

const GridExample = () => <DatasetControl.Root onLoad={loadCustomers} height='500px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Map.Leaflet.Root fieldMapping={FIELD_MAPPING}>
            <CustomerCount />
        </Map.Leaflet.Root>
    </DatasetControl.Body>
</DatasetControl.Root>
