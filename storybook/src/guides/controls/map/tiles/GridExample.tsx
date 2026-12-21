import React from 'react'
import { Map, DatasetControl, useTheme } from '@talxis/base-controls'
import { ChoiceGroup, IChoiceGroupOption } from '@fluentui/react'
import { loadCities } from './cities'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const ESRI = 'Tiles &copy; <a href="https://www.esri.com">Esri</a>'

//left out, the map draws OpenStreetMap's light tiles
const TILES: { [key: string]: { tileUrl?: string; attribution?: string } } = {
    streets: {},
    dark: { tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', attribution: ESRI },
    satellite: { tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', attribution: ESRI },
}

const OPTIONS: IChoiceGroupOption[] = [
    { key: 'streets', text: 'Streets' },
    { key: 'dark', text: 'Dark' },
    { key: 'satellite', text: 'Satellite' },
]

const GridExample = () => {
    //tiles ignore the app theme, so the dark theme starts on dark tiles
    const [tiles, setTiles] = React.useState(useTheme().isInverted ? 'dark' : 'streets')

    return <div>
        <ChoiceGroup
            label='Tiles'
            selectedKey={tiles}
            options={OPTIONS}
            onChange={(_, option) => option && setTiles(option.key)}
            styles={{ flexContainer: { display: 'flex', gap: 16 } }} />
        <DatasetControl.Root onLoad={loadCities}>
            <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='440px' {...TILES[tiles]} />
        </DatasetControl.Root>
    </div>
}
