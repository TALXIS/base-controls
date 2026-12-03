import React from 'react'
import { DatasetControl, LeafletMap } from '@talxis/base-controls'
import { loadStores } from './stores'
import { PinLegend, STORE_PINS } from './StorePin'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl onLoad={loadStores}>
    <LeafletMap fieldMapping={FIELD_MAPPING} height='480px' components={{ marker: { pin: STORE_PINS } }}>
        <PinLegend />
    </LeafletMap>
</DatasetControl>
