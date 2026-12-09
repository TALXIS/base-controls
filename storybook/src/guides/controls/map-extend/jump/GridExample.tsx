import React from 'react'
import { Map, DatasetControl } from '@talxis/base-controls'
import { loadCities } from './cities'
import { CityButtons } from './CityButtons'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl onLoad={loadCities}>
    <Map.Leaflet fieldMapping={FIELD_MAPPING} height='440px'>
        <CityButtons />
    </Map.Leaflet>
</DatasetControl>
