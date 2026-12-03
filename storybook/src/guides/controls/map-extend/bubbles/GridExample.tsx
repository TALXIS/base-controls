import React from 'react'
import { DatasetControl, LeafletMap, LeafletUiComponents } from '@talxis/base-controls'
import { loadStores } from './stores'
import { SalesBubbles } from './SalesBubbles'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl onLoad={loadStores}>
    <LeafletMap
        fieldMapping={FIELD_MAPPING}
        height='480px'
        components={{ map: { onRender: props => LeafletUiComponents.onRender({ ...props, children: <>{props.children}<SalesBubbles /></> }) } }} />
</DatasetControl>
