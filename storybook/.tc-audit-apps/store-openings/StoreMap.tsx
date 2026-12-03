import { LeafletMap, useTheme } from '@talxis/base-controls'

//OpenStreetMap's own tiles are light only
const DARK_TILES = {
    tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
}

//a pin for each store of the DatasetControl around it, with a popup of its fields
export const StoreMap = () => {
    const isDark = useTheme().isInverted
    return <LeafletMap fieldMapping={{ latitude: 'lat', longitude: 'lng' }} {...(isDark ? DARK_TILES : {})} />
}
