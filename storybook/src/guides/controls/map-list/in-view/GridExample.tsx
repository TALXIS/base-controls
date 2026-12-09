import React from 'react'
import { Map, DatasetControl } from '@talxis/base-controls'
import { loadStores } from './stores'
import { InView } from './InView'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl onLoad={loadStores}>
    <Map.Leaflet fieldMapping={FIELD_MAPPING} height='420px'>
        <InView />
    </Map.Leaflet>
</DatasetControl>
