import React from 'react'
import { DatasetControl, LeafletMap } from '@talxis/base-controls'
import { loadStores } from './stores'
import { InView } from './InView'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl onLoad={loadStores}>
    <LeafletMap fieldMapping={FIELD_MAPPING} height='420px'>
        <InView />
    </LeafletMap>
</DatasetControl>
