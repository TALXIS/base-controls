import React from 'react'
import { Map } from '@talxis/base-controls'
import { Link } from '@fluentui/react'
import { useVenue } from './useVenue'

export const VenuePin = (props: React.ComponentProps<typeof Map.Ui.Marker.Pin>) => <Map.Ui.Marker.Pin {...props} color={useVenue().isSelected ? '#d13438' : undefined} />

export const VenuePopup = () => {
    const { isSelected, toggle } = useVenue()
    return <>
        <Map.Popup.Header />
        <Map.Ui.Popup.Body>
            <Map.Popup.FieldList>
                <Map.Popup.Field columnName='city' iconName='POI' />
                <Map.Popup.Field columnName='seats' iconName='People' />
            </Map.Popup.FieldList>
        </Map.Ui.Popup.Body>
        <Map.Ui.Popup.Footer>
            <Map.Ui.Popup.Footer.End>
                <Link onClick={toggle}>{isSelected ? 'Remove from the roadshow' : 'Add to the roadshow'}</Link>
            </Map.Ui.Popup.Footer.End>
        </Map.Ui.Popup.Footer>
    </>
}
