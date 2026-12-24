import React from 'react'
import { DatasetControl, Map } from '@talxis/frontend'
import { loadStores } from './stores'
import { BUBBLE_PINS } from './SalesBubble'
import { InView } from './InView'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl.Root onLoad={loadStores}>
    <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='460px' components={{ marker: { pin: BUBBLE_PINS } }}>
        <InView />
    </Map.Leaflet.Root>
</DatasetControl.Root>
