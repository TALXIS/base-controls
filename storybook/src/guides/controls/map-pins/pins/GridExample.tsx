import React from 'react'
import { Map, DatasetControl } from '@talxis/base-controls'
import { loadStores } from './stores'
import { PinLegend, STORE_PINS } from './StorePin'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl.Root onLoad={loadStores}>
    <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='480px' components={{ marker: { pin: STORE_PINS } }}>
        <PinLegend />
    </Map.Leaflet.Root>
</DatasetControl.Root>
