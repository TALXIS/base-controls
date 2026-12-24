import React from 'react'
import { DatasetControl, Map } from '@talxis/frontend'
import { loadOffices } from './offices'

//the columns a pin's position comes from
const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl.Root onLoad={loadOffices}>
    <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='420px' />
</DatasetControl.Root>
