import { Field, IMapUiMarkerPinProps, LeafletMap, Map, useMapRecord, useTheme } from '@talxis/base-controls'
import dayjs from 'dayjs'
import { STATUSES } from './stores'

//OpenStreetMap's own tiles are light only
const DARK_TILES = {
    tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
}

const RELATIVE_DAYS = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

//a pin in the colour of the store's status
const StorePin = (props: IMapUiMarkerPinProps) => {
    const status = Number(useMapRecord().getValue('status'))
    return <Map.Ui.MarkerPin {...props} color={STATUSES.find(option => option.Value === status)?.Color} />
}

//the status beside the name, and how far off the opening is
const StorePopup = () => {
    const store = useMapRecord()
    const days = dayjs(store.getValue('openingdate')).diff(dayjs().startOf('day'), 'day')
    return <>
        <Map.Popup.Header statusColumnName='status' />
        <Map.Popup.Body>
            <Map.Popup.FieldList>
                <Map.Popup.Field columnName='manager' iconName='Contact' />
                <Field.Value label='Opening' iconName='Calendar'>
                    {store.getFormattedValue('openingdate')}, {RELATIVE_DAYS.format(days, 'day')}
                </Field.Value>
                <Map.Popup.Field columnName='floorarea' iconName='Shop' />
            </Map.Popup.FieldList>
        </Map.Popup.Body>
    </>
}

export const StoreMap = () => {
    const isDark = useTheme().isInverted
    return <LeafletMap fieldMapping={{ latitude: 'lat', longitude: 'lng' }} {...(isDark ? DARK_TILES : {})} components={{
        marker: {
            pin: { onRenderPin: props => <StorePin {...props} /> },
            popup: { onRender: () => <StorePopup /> },
        },
    }} />
}
