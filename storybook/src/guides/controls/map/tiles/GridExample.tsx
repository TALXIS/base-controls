import React from 'react'
import { Map, DatasetControl } from '@talxis/base-controls'
import { Toggle } from '@fluentui/react'
import { loadCities } from './cities'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const DARK_TILES = {
    tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; <a href="https://www.esri.com">Esri</a>',
}

const GridExample = () => {
    const [isDark, setIsDark] = React.useState(true)

    return <div>
        <Toggle label='Dark tiles' inlineLabel checked={isDark} onChange={(_, checked) => setIsDark(!!checked)} />
        <DatasetControl onLoad={loadCities}>
            <Map.Leaflet fieldMapping={FIELD_MAPPING} height='440px' {...(isDark ? DARK_TILES : {})} />
        </DatasetControl>
    </div>
}
