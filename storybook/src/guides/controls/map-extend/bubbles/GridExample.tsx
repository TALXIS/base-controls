import React from 'react'
import { Map, DatasetControl } from '@talxis/base-controls'
import { loadStores } from './stores'
import { BUBBLE_PINS } from './SalesBubble'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl onLoad={loadStores}>
    <Map.Leaflet fieldMapping={FIELD_MAPPING} height='480px' components={{ marker: { pin: BUBBLE_PINS } }} />
</DatasetControl>
