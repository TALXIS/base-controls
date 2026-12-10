import React from 'react'
import { Map, DatasetControl } from '@talxis/base-controls'
import { loadCities } from './cities'
import { CityButtons } from './CityButtons'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl.Root onLoad={loadCities}>
    <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='440px'>
        <CityButtons />
    </Map.Leaflet.Root>
</DatasetControl.Root>
