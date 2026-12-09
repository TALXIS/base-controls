import React from 'react'
import { Map, DatasetControl } from '@talxis/base-controls'
import { loadCities } from './cities'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl onLoad={loadCities}>
    <Map.Leaflet fieldMapping={FIELD_MAPPING} height='440px' />
</DatasetControl>
