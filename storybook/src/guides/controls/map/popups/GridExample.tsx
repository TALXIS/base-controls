import React from 'react'
import { DatasetControl, LeafletMap } from '@talxis/base-controls'
import { loadStores } from './stores'
import { StorePopup } from './StorePopup'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl onLoad={loadStores}>
    <LeafletMap
        fieldMapping={FIELD_MAPPING}
        height='480px'
        components={{ marker: { popup: { onRender: () => <StorePopup /> } } }} />
</DatasetControl>
