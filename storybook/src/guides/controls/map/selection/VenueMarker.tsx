import React from 'react'
import { IMapUiMarkerPinProps, Map } from '@talxis/base-controls'
import { Link } from '@fluentui/react'
import { useVenue } from './useVenue'

export const VenuePin = (props: IMapUiMarkerPinProps) => <Map.Ui.MarkerPin {...props} color={useVenue().isSelected ? '#d13438' : undefined} />

export const VenuePopup = () => {
    const { isSelected, toggle } = useVenue()
    return <>
        <Map.Popup.Header />
        <Map.Popup.Body>
            <Map.Popup.FieldList>
                <Map.Popup.Field columnName='city' iconName='POI' />
                <Map.Popup.Field columnName='seats' iconName='People' />
            </Map.Popup.FieldList>
        </Map.Popup.Body>
        <Map.Popup.Footer>
            <Map.Popup.Footer.End>
                <Link onClick={toggle}>{isSelected ? 'Remove from the roadshow' : 'Add to the roadshow'}</Link>
            </Map.Popup.Footer.End>
        </Map.Popup.Footer>
    </>
}
