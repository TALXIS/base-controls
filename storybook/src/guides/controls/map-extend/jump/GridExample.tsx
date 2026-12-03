import React from 'react'
import { DatasetControl, LeafletMap } from '@talxis/base-controls'
import { loadCities } from './cities'
import { CityButtons } from './CityButtons'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl onLoad={loadCities}>
    <LeafletMap fieldMapping={FIELD_MAPPING} height='440px'>
        <CityButtons />
    </LeafletMap>
</DatasetControl>
