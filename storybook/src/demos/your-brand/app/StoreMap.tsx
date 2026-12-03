import { LeafletMap } from '@talxis/base-controls'

//draws the stores of the DatasetControl around it
export const StoreMap = () => <LeafletMap fieldMapping={{ latitude: 'lat', longitude: 'lng' }} />
