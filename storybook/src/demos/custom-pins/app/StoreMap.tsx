import { IMapUiMarkerPinProps, LeafletMap, Map, useMapRecord } from '@talxis/base-controls'
import type { IRecord } from '@talxis/client-libraries'
import { Link } from '@fluentui/react'
import { STATUSES } from './stores'

//how the map hands a store to open to the app
interface IStoreMapProps {
    onOpenStore: (store: IRecord) => void
}

//a pin in the colour of the store's status
const StorePin = (props: IMapUiMarkerPinProps) => {
    const status = Number(useMapRecord().getValue('status'))
    return <Map.Ui.MarkerPin {...props} color={STATUSES.find(option => option.Value === status)?.Color} />
}

//a pin's popup with a link that opens the store
const StorePopup = (props: IStoreMapProps) => {
    const store = useMapRecord()
    return <>
        <Map.Popup.Header statusColumnName='status' />
        <Map.Popup.Body>
            <Map.Popup.FieldList>
                <Map.Popup.Field columnName='manager' iconName='Contact' />
                <Map.Popup.Field columnName='openingdate' iconName='Calendar' />
            </Map.Popup.FieldList>
            <Link onClick={() => props.onOpenStore(store)}>Open the store</Link>
        </Map.Popup.Body>
    </>
}

export const StoreMap = (props: IStoreMapProps) => <LeafletMap fieldMapping={{ latitude: 'lat', longitude: 'lng' }} components={{
    //the slots that draw each pin and its popup
    marker: {
        pin: { onRenderPin: pinProps => <StorePin {...pinProps} /> },
        popup: { onRender: () => <StorePopup {...props} /> },
    },
}} />
