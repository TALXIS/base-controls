import React from 'react'
import { Map, DatasetControl } from '@talxis/base-controls'
import { loadStores } from './stores'
import { InView } from './InView'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl.Root onLoad={loadStores}>
    <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='420px'>
        <InView />
    </Map.Leaflet.Root>
</DatasetControl.Root>
