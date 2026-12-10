import { Map, DatasetControl, useTheme } from '@talxis/base-controls'
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const STORES = [
    { storeid: 'prague', name: 'Prague', lat: 50.0755, lng: 14.4378 },
    { storeid: 'vienna', name: 'Vienna', lat: 48.2082, lng: 16.3738 },
    { storeid: 'berlin', name: 'Berlin', lat: 52.52, lng: 13.405 },
    { storeid: 'warsaw', name: 'Warsaw', lat: 52.2297, lng: 21.0122 },
    { storeid: 'budapest', name: 'Budapest', lat: 47.4979, lng: 19.0402 },
    { storeid: 'munich', name: 'Munich', lat: 48.1351, lng: 11.582 },
]

const loadStores = async () => ({
    provider: new MemoryDataProvider({
        dataSource: STORES,
        metadata: { PrimaryIdAttribute: 'storeid', PrimaryNameAttribute: 'name', LogicalName: 'store' },
        columns: [
            { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    }),
})

//OpenStreetMap's own tiles are light only
const DARK_TILES = {
    tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
}

const StoreMap = () => <Map.Leaflet.Root fieldMapping={{ latitude: 'lat', longitude: 'lng' }} height='100%' {...(useTheme().isInverted ? DARK_TILES : {})} />

export const MapTile = () => <DatasetControl.Root onLoad={loadStores} height='100%'>
    <StoreMap />
</DatasetControl.Root>
