import React from 'react'
import { DatasetControl, IMapUiMarkerPinProps, LeafletMap, Map, useMapRecord } from '@talxis/base-controls'
import { loadStores, STATUSES } from './stores'

//a component, so it may call React hooks
const StorePin = (props: IMapUiMarkerPinProps) => {
    const status = Number(useMapRecord().getValue('status'))
    return <Map.Ui.MarkerPin {...props} color={STATUSES.find(option => option.Value === status)?.Color} />
}

const GridExample = () => <DatasetControl onLoad={loadStores} height='440px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <LeafletMap fieldMapping={{ latitude: 'lat', longitude: 'lng' }} components={{ marker: { pin: { onRenderPin: props => <StorePin {...props} /> } } }} />
    </DatasetControl.Body>
</DatasetControl>
