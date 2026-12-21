import React from 'react'
import { DatasetControl, Map, useMapRecord } from '@talxis/base-controls'
import { loadStores, STATUSES } from './stores'

//a component, so it may call React hooks
const StorePin = (props: React.ComponentProps<typeof Map.Ui.Marker.Pin>) => {
    const status = Number(useMapRecord().getValue('status'))
    return <Map.Ui.Marker.Pin {...props} color={STATUSES.find(option => option.Value === status)?.Color} />
}

const GridExample = () => <DatasetControl.Root onLoad={loadStores} height='440px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Map.Leaflet.Root fieldMapping={{ latitude: 'lat', longitude: 'lng' }} components={{ marker: { pin: { onRenderPin: props => <StorePin {...props} /> } } }} />
    </DatasetControl.Body>
</DatasetControl.Root>
